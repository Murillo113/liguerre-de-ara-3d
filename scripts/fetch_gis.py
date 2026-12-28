#!/usr/bin/env python3
"""
Fetch and bake real official Spanish geospatial data for Ligüerre de Ara (Fiscal, Huesca)
into public/data/ using EPSG:25830 (ETRS89 / UTM zone 30N).

Sources (100% public & official):
- IGN MDT WCS (Elevacion25830_2 & Elevacion25830_25): https://servicios.idee.es/wcs-inspire/mdt
- IGN PNOA WMS 1.1.1 (OI.OrthoimageCoverage): https://www.ign.es/wms-inspire/pnoa-ma
- Catastro INSPIRE WFS (BU:Building, BU:BuildingPart, AD:Address): http://ovc.catastro.meh.es/INSPIRE/
"""

from __future__ import annotations

import base64
import io
import json
import math
import os
import random
import struct
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Dict, List, Optional, Tuple

from PIL import Image

# Local scene origin centered on Ligüerre de Ara (EPSG:25830, meters)
ORIGIN_E = 740165.0
ORIGIN_N = 4706620.0
ORIGIN_Y = 720.0  # Subtracted so worldY stays near 0; displayed altitude = worldY + ORIGIN_Y

OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "data"

USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "Chrome/120.0.0.0 Safari/537.36"
)


def fetch_bytes(url: str, timeout: int = 35, retries: int = 3) -> bytes:
    last_err: Optional[Exception] = None
    for attempt in range(1, retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read()
        except Exception as exc:
            last_err = exc
            print(f"  [retry {attempt}/{retries}] {url[:90]}... -> {exc}")
            time.sleep(1.5 * attempt)
    raise RuntimeError(f"Failed fetching {url}: {last_err}")


def utm_to_local(easting: float, northing: float) -> Tuple[float, float]:
    """Convert EPSG:25830 (E, N) to Three.js world (X=+East, Z=+South/-North)."""
    return (round(easting - ORIGIN_E, 2), round(-(northing - ORIGIN_N), 2))


def parse_wcs_asc(raw: bytes) -> Tuple[int, int, float, float, float, List[List[float]]]:
    """Parse multipart MIME ArcGrid ASCII response from IGN WCS."""
    text = raw.decode("utf-8", errors="replace")
    lines = text.splitlines()
    start_idx = None
    for i, line in enumerate(lines):
        if line.strip().lower().startswith("ncols"):
            start_idx = i
            break
    if start_idx is None:
        raise ValueError(f"Could not find ASC header in WCS response: {text[:400]}")

    header: Dict[str, float] = {}
    data_tokens: List[str] = []
    for line in lines[start_idx:]:
        s = line.strip()
        if not s:
            continue
        if s.startswith("--wcs"):
            break
        parts = s.split()
        key = parts[0].lower()
        if key in {"ncols", "nrows", "xllcorner", "yllcorner", "xllcenter", "yllcenter", "cellsize", "nodata_value"} and len(parts) == 2:
            header[key] = float(parts[1])
        else:
            data_tokens.extend(parts)

    cols = int(header["ncols"])
    rows = int(header["nrows"])
    cellsize = float(header["cellsize"])
    if "xllcorner" in header:
        xll = float(header["xllcorner"])
        yll = float(header["yllcorner"])
    else:
        xll = float(header["xllcenter"]) - cellsize * 0.5
        yll = float(header["yllcenter"]) - cellsize * 0.5
    nodata = header.get("nodata_value", -9999.0)

    expected = cols * rows
    if len(data_tokens) < expected:
        raise ValueError(f"Expected {expected} elevation values, got {len(data_tokens)}")

    vals = [float(t) for t in data_tokens[:expected]]
    grid: List[List[float]] = []
    for r in range(rows):
        row = vals[r * cols : (r + 1) * cols]
        grid.append(row)

    # Fill nodata with nearest valid neighbor average
    for r in range(rows):
        for c in range(cols):
            v = grid[r][c]
            if v <= nodata + 1.0 or v < -100.0 or v > 5000.0:
                neighbors = []
                for dr in (-1, 0, 1):
                    for dc in (-1, 0, 1):
                        nr, nc = r + dr, c + dc
                        if 0 <= nr < rows and 0 <= nc < cols:
                            nv = grid[nr][nc]
                            if nv > nodata + 1.0 and -100.0 < nv < 5000.0:
                                neighbors.append(nv)
                grid[r][c] = sum(neighbors) / len(neighbors) if neighbors else ORIGIN_Y

    return cols, rows, xll, yll, cellsize, grid


def encode_elev_json(
    cols: int,
    rows: int,
    min_e: float,
    min_n: float,
    max_e: float,
    max_n: float,
    grid: List[List[float]],
) -> dict:
    """Encode elevation grid (rows ordered North-to-South) as uint16 base64."""
    flat = [v for row in grid for v in row]
    min_y = min(flat)
    max_y = max(flat)
    span = max(max_y - min_y, 1e-6)
    scale = span / 65535.0
    packed = bytearray(len(flat) * 2)
    for i, v in enumerate(flat):
        q = int(round((v - min_y) / scale))
        if q < 0:
            q = 0
        elif q > 65535:
            q = 65535
        struct.pack_into("<H", packed, i * 2, q)

    return {
        "originE": ORIGIN_E,
        "originN": ORIGIN_N,
        "originY": ORIGIN_Y,
        "minE": min_e,
        "minN": min_n,
        "maxE": max_e,
        "maxN": max_n,
        "cols": cols,
        "rows": rows,
        "minY": round(min_y, 3),
        "maxY": round(max_y, 3),
        "scale": scale,
        "data": base64.b64encode(bytes(packed)).decode("ascii"),
    }


def fetch_elev_inner() -> dict:
    print("1/6 Fetching inner high-resolution IGN MDT (1km x 1km)...")
    min_e, max_e = ORIGIN_E - 500.0, ORIGIN_E + 500.0
    min_n, max_n = ORIGIN_N - 500.0, ORIGIN_N + 500.0
    url = (
        "https://servicios.idee.es/wcs-inspire/mdt?"
        "service=WCS&version=2.0.1&request=GetCoverage"
        "&coverageId=Elevacion25830_2"
        f"&subset=x({int(min_e)},{int(max_e)})&subset=y({int(min_n)},{int(max_n)})"
        "&format=application/asc"
    )
    raw = fetch_bytes(url)
    cols, rows, xll, yll, cellsize, grid = parse_wcs_asc(raw)
    encoded = encode_elev_json(
        cols,
        rows,
        round(xll, 2),
        round(yll, 2),
        round(xll + cols * cellsize, 2),
        round(yll + rows * cellsize, 2),
        grid,
    )
    encoded["cellsize"] = cellsize
    encoded["bboxLocal"] = {
        "minX": round(min_e - ORIGIN_E, 2),
        "maxX": round(max_e - ORIGIN_E, 2),
        "minZ": round(-(max_n - ORIGIN_N), 2),
        "maxZ": round(-(min_n - ORIGIN_N), 2),
    }
    out_path = OUT_DIR / "elev_inner.json"
    out_path.write_text(json.dumps(encoded, separators=(",", ":")))
    print(
        f"    -> {cols}x{rows} (cell={cellsize}m), elev {encoded['minY']:.1f}m..{encoded['maxY']:.1f}m, "
        f"{out_path.stat().st_size // 1024} KB"
    )
    return {"grid": grid, "cols": cols, "rows": rows, "minE": min_e, "maxE": max_e, "minN": min_n, "maxN": max_n}


def fetch_elev_outer() -> dict:
    print("2/6 Fetching outer Pyrenees panorama IGN MDT (12km x 12km)...")
    min_e, max_e = ORIGIN_E - 6000.0, ORIGIN_E + 6000.0
    min_n, max_n = ORIGIN_N - 6000.0, ORIGIN_N + 6000.0
    url = (
        "https://servicios.idee.es/wcs-inspire/mdt?"
        "service=WCS&version=2.0.1&request=GetCoverage"
        "&coverageId=Elevacion25830_25"
        f"&subset=x({int(min_e)},{int(max_e)})&subset=y({int(min_n)},{int(max_n)})"
        "&format=application/asc"
    )
    raw = fetch_bytes(url, timeout=45)
    cols, rows, xll, yll, cellsize, grid = parse_wcs_asc(raw)

    # Downsample by factor 2 (480x480 -> 240x240) averaging 2x2 cells for smooth mountain horizon
    ds_rows = rows // 2
    ds_cols = cols // 2
    ds_grid: List[List[float]] = []
    for r in range(ds_rows):
        row = []
        r0 = r * 2
        for c in range(ds_cols):
            c0 = c * 2
            avg = 0.25 * (
                grid[r0][c0] + grid[r0][c0 + 1] + grid[r0 + 1][c0] + grid[r0 + 1][c0 + 1]
            )
            row.append(avg)
        ds_grid.append(row)

    encoded = encode_elev_json(
        ds_cols,
        ds_rows,
        round(xll, 2),
        round(yll, 2),
        round(xll + cols * cellsize, 2),
        round(yll + rows * cellsize, 2),
        ds_grid,
    )
    encoded["cellsize"] = cellsize * 2.0
    encoded["bboxLocal"] = {
        "minX": round(min_e - ORIGIN_E, 2),
        "maxX": round(max_e - ORIGIN_E, 2),
        "minZ": round(-(max_n - ORIGIN_N), 2),
        "maxZ": round(-(min_n - ORIGIN_N), 2),
    }
    out_path = OUT_DIR / "elev_outer.json"
    out_path.write_text(json.dumps(encoded, separators=(",", ":")))
    print(
        f"    -> {cols}x{rows} downsampled to {ds_cols}x{ds_rows}, "
        f"elev {encoded['minY']:.1f}m..{encoded['maxY']:.1f}m, "
        f"{out_path.stat().st_size // 1024} KB"
    )
    return encoded


def fetch_pnoa_jpg(bbox: Tuple[float, float, float, float], width: int, height: int, out_path: Path, quality: int = 84) -> Image.Image:
    min_e, min_n, max_e, max_n = bbox
    url = (
        "https://www.ign.es/wms-inspire/pnoa-ma?"
        "service=WMS&version=1.1.1&request=GetMap"
        "&layers=OI.OrthoimageCoverage&styles="
        f"&srs=EPSG:25830&bbox={int(min_e)},{int(min_n)},{int(max_e)},{int(max_n)}"
        f"&width={width}&height={height}&format=image/jpeg"
    )
    raw = fetch_bytes(url, timeout=45)
    img = Image.open(io.BytesIO(raw)).convert("RGB")
    img.save(out_path, format="JPEG", quality=quality, optimize=True)
    return img


def fetch_orthos() -> Image.Image:
    print("3/6 Fetching IGN PNOA aerial orthophotos...")
    # Inner 1km x 1km
    inner_bbox = (ORIGIN_E - 500.0, ORIGIN_N - 500.0, ORIGIN_E + 500.0, ORIGIN_N + 500.0)
    inner_path = OUT_DIR / "ortho_inner.jpg"
    inner_img = fetch_pnoa_jpg(inner_bbox, 2048, 2048, inner_path, quality=84)
    print(f"    -> ortho_inner.jpg {inner_img.size}, {inner_path.stat().st_size // 1024} KB")

    # Outer 12km x 12km
    outer_bbox = (ORIGIN_E - 6000.0, ORIGIN_N - 6000.0, ORIGIN_E + 6000.0, ORIGIN_N + 6000.0)
    outer_path = OUT_DIR / "ortho_outer.jpg"
    outer_img = fetch_pnoa_jpg(outer_bbox, 2048, 2048, outer_path, quality=80)
    print(f"    -> ortho_outer.jpg {outer_img.size}, {outer_path.stat().st_size // 1024} KB")

    # Tight minimap centered around village core: E=[739950, 740380], N=[4706430, 4706860]
    mini_bbox = (739950.0, 4706430.0, 740380.0, 4706860.0)
    mini_path = OUT_DIR / "ortho_minimap.jpg"
    mini_img = fetch_pnoa_jpg(mini_bbox, 512, 512, mini_path, quality=85)
    print(f"    -> ortho_minimap.jpg {mini_img.size}, {mini_path.stat().st_size // 1024} KB")

    return inner_img


def parse_pos_list(text: str) -> List[List[float]]:
    nums = [float(v) for v in text.strip().split()]
    pts: List[List[float]] = []
    for i in range(0, len(nums) - 1, 2):
        lx, lz = utm_to_local(nums[i], nums[i + 1])
        pts.append([lx, lz])
    # Remove duplicate closing vertex
    if len(pts) >= 2 and abs(pts[0][0] - pts[-1][0]) < 1e-3 and abs(pts[0][1] - pts[-1][1]) < 1e-3:
        pts.pop()
    return pts


def poly_area_signed(ring: List[List[float]]) -> float:
    a = 0.0
    n = len(ring)
    for i in range(n):
        x1, z1 = ring[i]
        x2, z2 = ring[(i + 1) % n]
        a += x1 * z2 - x2 * z1
    return 0.5 * a


def point_in_ring(px: float, pz: float, ring: List[List[float]]) -> bool:
    inside = False
    n = len(ring)
    j = n - 1
    for i in range(n):
        xi, zi = ring[i]
        xj, zj = ring[j]
        if ((zi > pz) != (zj > pz)) and (px < (xj - xi) * (pz - zi) / ((zj - zi) or 1e-12) + xi):
            inside = not inside
        j = i
    return inside


def point_to_segment_dist(px: float, pz: float, ax: float, az: float, bx: float, bz: float) -> float:
    dx, dz = bx - ax, bz - az
    len2 = dx * dx + dz * dz
    if len2 < 1e-12:
        return math.hypot(px - ax, pz - az)
    t = max(0.0, min(1.0, ((px - ax) * dx + (pz - az) * dz) / len2))
    return math.hypot(px - (ax + t * dx), pz - (az + t * dz))


def point_to_ring_dist(px: float, pz: float, ring: List[List[float]]) -> float:
    """Signed distance: negative if inside ring, positive outside."""
    if len(ring) < 3:
        return 1e9
    best = 1e9
    n = len(ring)
    for i in range(n):
        ax, az = ring[i]
        bx, bz = ring[(i + 1) % n]
        d = point_to_segment_dist(px, pz, ax, az, bx, bz)
        if d < best:
            best = d
    if point_in_ring(px, pz, ring):
        return -best
    return best


def fetch_catastro() -> Tuple[List[dict], dict]:
    print("4/6 Fetching Catastro INSPIRE buildings, parts & addresses...")
    bbox = "739680,4706350,740550,4707100"
    base_bu = "http://ovc.catastro.meh.es/INSPIRE/wfsBU.aspx"
    base_ad = "http://ovc.catastro.meh.es/INSPIRE/wfsAD.aspx"

    b_xml = fetch_bytes(f"{base_bu}?service=WFS&version=2.0.0&request=GetFeature&typenames=BU:Building&srsname=EPSG:25830&bbox={bbox}", timeout=30)
    bp_xml = fetch_bytes(f"{base_bu}?service=WFS&version=2.0.0&request=GetFeature&typenames=BU:BuildingPart&srsname=EPSG:25830&bbox={bbox}", timeout=30)
    ad_xml = fetch_bytes(f"{base_ad}?service=WFS&version=2.0.0&request=GetFeature&typenames=AD:Address&srsname=EPSG:25830&bbox={bbox}", timeout=30)

    # Parse Buildings
    broot = ET.fromstring(b_xml)
    buildings_by_ref: Dict[str, dict] = {}
    for el in broot.iter():
        if not el.tag.endswith("}Building"):
            continue
        gid = el.attrib.get("{http://www.opengis.net/gml/3.2}id", "")
        ref = gid.split(".")[-1].strip()
        if not ref:
            continue
        use = next((c.text.strip() for c in el.iter() if c.tag.endswith("}currentUse") and c.text), "1_residential")
        cond = next((c.text.strip() for c in el.iter() if c.tag.endswith("}conditionOfConstruction") and c.text), "functional")
        year_raw = next((c.text.strip() for c in el.iter() if c.tag.endswith("}beginning") and c.text), "")
        year = int(year_raw[:4]) if len(year_raw) >= 4 and year_raw[:4].isdigit() else None
        area_raw = next((c.text.strip() for c in el.iter() if c.tag.endswith("}value") and c.text), "")
        area = float(area_raw) if area_raw else None
        lc = next((c.text.strip() for c in el.iter() if c.tag.endswith("}lowerCorner") and c.text), "")
        uc = next((c.text.strip() for c in el.iter() if c.tag.endswith("}upperCorner") and c.text), "")
        cx, cz = 0.0, 0.0
        if lc and uc:
            lx, ly = map(float, lc.split())
            ux, uy = map(float, uc.split())
            cx, cz = utm_to_local((lx + ux) * 0.5, (ly + uy) * 0.5)
        buildings_by_ref[ref] = {
            "ref": ref,
            "use": use,
            "condition": cond,
            "year": year,
            "area": round(area, 1) if area is not None else None,
            "centroid": [cx, cz],
            "street": None,
            "number": None,
            "entrance": None,
            "parts": [],
        }

    # Parse BuildingParts (exterior vs interior rings strictly separated)
    bproot = ET.fromstring(bp_xml)
    total_parts = 0
    for el in bproot.iter():
        if not el.tag.endswith("}BuildingPart"):
            continue
        gid = el.attrib.get("{http://www.opengis.net/gml/3.2}id", "")
        raw_id = gid.replace("ES.SDGC.BU.", "")
        parent_ref = raw_id.split("_part")[0].strip()
        if parent_ref not in buildings_by_ref:
            # Occasionally a part appears without parent in bbox edge; create placeholder
            buildings_by_ref[parent_ref] = {
                "ref": parent_ref,
                "use": "1_residential",
                "condition": "functional",
                "year": None,
                "area": None,
                "centroid": [0.0, 0.0],
                "street": None,
                "number": None,
                "entrance": None,
                "parts": [],
            }
        fl_text = next((c.text.strip() for c in el.iter() if c.tag.endswith("}numberOfFloorsAboveGround") and c.text), "1")
        try:
            floors = int(fl_text)
        except ValueError:
            floors = 1

        # A BuildingPart can contain one or more PolygonPatch (Surface/patches) or Polygon elements
        for poly in el.iter():
            if not (poly.tag.endswith("}PolygonPatch") or poly.tag.endswith("}Polygon")):
                continue
            exterior: List[List[float]] = []
            holes: List[List[List[float]]] = []
            for child in poly:
                tag = child.tag.split("}")[-1]
                if tag == "exterior":
                    pl = next((n.text for n in child.iter() if n.tag.endswith("}posList") and n.text), None)
                    if pl:
                        exterior = parse_pos_list(pl)
                elif tag == "interior":
                    pl = next((n.text for n in child.iter() if n.tag.endswith("}posList") and n.text), None)
                    if pl:
                        ring = parse_pos_list(pl)
                        if len(ring) >= 3:
                            holes.append(ring)
            if len(exterior) < 3:
                continue
            # Ensure positive signed area (consistent winding in XZ plane)
            area = poly_area_signed(exterior)
            if abs(area) < 2.0:
                continue
            if area < 0:
                exterior.reverse()
            norm_holes = []
            for h in holes:
                if abs(poly_area_signed(h)) < 1.0:
                    continue
                if poly_area_signed(h) > 0:
                    h.reverse()
                norm_holes.append(h)

            buildings_by_ref[parent_ref]["parts"].append({
                "id": raw_id,
                "floors": floors,
                "area": round(abs(area), 1),
                "exterior": exterior,
                "holes": norm_holes,
            })
            total_parts += 1

    # Parse Addresses & Thoroughfare names
    aroot = ET.fromstring(ad_xml)
    tn_map: Dict[str, str] = {}
    for el in aroot.iter():
        if el.tag.endswith("}ThoroughfareName"):
            tid = "#" + el.attrib.get("{http://www.opengis.net/gml/3.2}id", "")
            txt = next((t.text.strip() for t in el.iter() if t.tag.endswith("}text") and t.text), "")
            if txt:
                tn_map[tid] = txt

    for a in aroot.iter():
        if not a.tag.endswith("}Address"):
            continue
        local_id = next((c.text.strip() for c in a.iter() if c.tag.endswith("}localId") and c.text), "")
        tokens = local_id.split(".")
        ref = tokens[-1].strip() if tokens else ""
        if ref not in buildings_by_ref:
            continue
        desig = next((c.text.strip() for c in a.iter() if c.tag.endswith("}designator") and c.text), "")
        if not desig and len(tokens) >= 4:
            cand = tokens[3].strip()
            if cand and cand.upper() != "S-N":
                desig = cand
        if desig.upper() == "S-N":
            desig = ""
        street_raw = ""
        for comp in a.iter():
            if comp.tag.endswith("}component"):
                href = comp.attrib.get("{http://www.w3.org/1999/xlink}href", "")
                if href in tn_map:
                    street_raw = tn_map[href]
                    break
        pos_text = next((c.text.strip() for c in a.iter() if c.tag.endswith("}pos") and c.text), "")
        ent = None
        if pos_text:
            e, n = map(float, pos_text.split()[:2])
            ex, ez = utm_to_local(e, n)
            ent = [ex, ez]

        b = buildings_by_ref[ref]
        if street_raw:
            if "UNICA" in street_raw.upper():
                b["street"] = "C/ Única"
            elif "AFUERAS" in street_raw.upper():
                b["street"] = "Afueras"
            else:
                b["street"] = street_raw.title()
        if desig:
            b["number"] = desig
        if ent:
            b["entrance"] = ent

    # Keep only buildings that have geometry
    valid_buildings = [b for b in buildings_by_ref.values() if b["parts"]]

    # Recompute accurate centroid from exterior rings of building parts
    for b in valid_buildings:
        all_pts = [pt for p in b["parts"] for pt in p["exterior"]]
        if all_pts:
            b["centroid"] = [
                round(sum(pt[0] for pt in all_pts) / len(all_pts), 2),
                round(sum(pt[1] for pt in all_pts) / len(all_pts), 2),
            ]
        # Store max floors across parts
        b["maxFloors"] = max((p["floors"] for p in b["parts"]), default=1)

    # Sort from village center (approx E=740165, N=4706620 -> [0, 0]) outward
    valid_buildings.sort(key=lambda b: math.hypot(b["centroid"][0], b["centroid"][1]))

    use_labels = {
        "1_residential": "Vivienda tradicional",
        "2_agriculture": "Borda / Agrícola",
        "3_industrial": "Nave / Almacén",
        "4_2_retail": "Casa rural / Local",
        "4_3_publicServices": "Servicio público / Iglesia",
    }

    for idx, b in enumerate(valid_buildings, start=1):
        b["id"] = f"C-{idx:02d}"
        b["isChurch"] = b["ref"] == "22152B00500171"
        b["useLabel"] = "Iglesia parroquial" if b["isChurch"] else use_labels.get(b["use"], "Edificación")

        # Human-friendly Spanish label
        if b["isChurch"]:
            b["label"] = "Iglesia de la Asunción"
        elif b["use"] == "4_2_retail":
            if b["street"] and b["number"]:
                b["label"] = f"Casa Rural / Local ({b['street']}, nº {b['number']})"
            else:
                b["label"] = f"Casa Rural / Local ({b['street'] or 'Ligüerre'})"
        elif b["use"] == "1_residential":
            if b["street"] and b["number"]:
                b["label"] = f"{b['street']}, nº {b['number']}"
            elif b["street"]:
                b["label"] = f"Casa en {b['street']}"
            else:
                b["label"] = f"Casa {b['id']}"
        elif b["condition"] == "declined":
            b["label"] = f"Ruina de piedra ({b['id']})"
        elif b["use"] in ("2_agriculture", "3_industrial"):
            if b["number"] and b["street"]:
                b["label"] = f"Borda / Nave ({b['street']}, nº {b['number']})"
            else:
                b["label"] = f"Borda / Nave ({b['id']})"
        else:
            b["label"] = f"Edificio {b['id']}"

        # Assign subtle architectural material variant (0..3) deterministically from ref
        b["stoneVariant"] = sum(ord(ch) for ch in b["ref"]) % 4
        b["roofVariant"] = 1 if (b["year"] and b["year"] >= 1995 and not b["isChurch"]) else 0

    meta = {
        "buildingsCount": len(valid_buildings),
        "partsCount": total_parts,
        "churchId": next((b["id"] for b in valid_buildings if b["isChurch"]), None),
    }
    print(f"    -> {len(valid_buildings)} buildings, {total_parts} building parts, church={meta['churchId']}")
    return valid_buildings, meta


def building_clearance(px: float, pz: float, buildings: List[dict]) -> float:
    """Minimum distance from point (px, pz) to any building part polygon (negative if inside)."""
    best = 1e9
    for b in buildings:
        for p in b["parts"]:
            d = point_to_ring_dist(px, pz, p["exterior"])
            if d < best:
                best = d
    return best


def sample_trees(inner_img: Image.Image, buildings: List[dict], spawn: dict) -> List[dict]:
    print("5/6 Sampling real forest canopy positions from PNOA orthophoto...")
    rng = random.Random(424747)
    w, h = inner_img.size
    px_data = inner_img.load()

    # Precompute building bboxes for fast rejection
    b_boxes = []
    for b in buildings:
        xs = [pt[0] for p in b["parts"] for pt in p["exterior"]]
        zs = [pt[1] for p in b["parts"] for pt in p["exterior"]]
        if xs and zs:
            b_boxes.append((min(xs) - 10.0, max(xs) + 10.0, min(zs) - 10.0, max(zs) + 10.0))

    trees: List[dict] = []
    step = 11.5
    sx, sz = spawn["x"], spawn["z"]

    x = -465.0
    while x <= 465.0:
        z = -465.0
        while z <= 465.0:
            jx = x + rng.uniform(-4.0, 4.0)
            jz = z + rng.uniform(-4.0, 4.0)

            # Avoid spawn corridor & core village streets
            if abs(jx - sx) < 9.0 and abs(jz - sz) < 9.0:
                z += step
                continue
            if -55.0 <= jx <= 60.0 and -95.0 <= jz <= 85.0:
                # Extra care inside the compact historic village footprint
                if building_clearance(jx, jz, buildings) < 9.5:
                    z += step
                    continue

            # Fast bbox rejection + polygon clearance
            near_b = False
            for (bminx, bmaxx, bminz, bmaxz) in b_boxes:
                if bminx <= jx <= bmaxx and bminz <= jz <= bmaxz:
                    near_b = True
                    break
            if near_b and building_clearance(jx, jz, buildings) < 7.0:
                z += step
                continue

            # Sample PNOA pixel (inner covers local [-500, 500] in X and Z; row 0 = North = -500)
            u = (jx + 500.0) / 1000.0
            v = (jz + 500.0) / 1000.0
            ix = max(0, min(w - 1, int(u * w)))
            iy = max(0, min(h - 1, int(v * h)))
            r, g, b_col = px_data[ix, iy]
            lum = (r + g + b_col) / 3.0

            # Detect dark woodland canopy (Scots pine & Pyrenean oak)
            if g >= r * 0.96 and g > b_col * 1.04 and lum < 125.0 and lum > 18.0:
                tree_type = 0 if (r < g * 0.97 or lum < 75.0) else 1
                scale = round(rng.uniform(0.75, 1.48), 2)
                # Slightly sparser near outer borders
                keep_prob = 0.85 if lum < 90.0 else 0.52
                if rng.random() < keep_prob:
                    trees.append({
                        "x": round(jx, 1),
                        "z": round(jz, 1),
                        "s": scale,
                        "t": tree_type,
                        "r": round(rng.uniform(0.0, math.pi * 2), 2),
                    })
            z += step
        x += step

    # Cap at ~1150 well-distributed trees
    if len(trees) > 1150:
        rng.shuffle(trees)
        trees = trees[:1150]
    print(f"    -> {len(trees)} trees placed on real woodland canopy")
    return trees


def compute_spawn_and_pois(buildings: List[dict]) -> Tuple[dict, List[dict]]:
    print("6/6 Computing verified outdoor spawn & POIs...")
    # Scan main street corridor of Ligüerre de Ara for max clearance from all footprints
    best_pt = (-20.0, 20.0)
    best_clr = -1e9
    for ix in range(-38, 22, 2):
        for iz in range(-22, 36, 2):
            clr = building_clearance(float(ix), float(iz), buildings)
            # Prefer close to village core (x around -22..+5, z around 0..25)
            score = min(clr, 9.0) - 0.04 * math.hypot(ix + 12.0, iz - 10.0)
            if clr >= 4.0 and score > best_clr:
                best_clr = score
                best_pt = (float(ix), float(iz))

    sx, sz = best_pt
    spawn_clr = building_clearance(sx, sz, buildings)

    # Locate church for Church POI
    church = next((b for b in buildings if b["isChurch"]), None)
    if church:
        cx, cz = church["centroid"]
        # Pick closest clear outdoor spot near church (preferring south/east side facing church)
        best_church_pt = (cx + 12.0, cz + 14.0)
        best_score = -1e9
        for dx in range(-20, 22, 2):
            for dz in range(6, 26, 2):
                px, pz = cx + dx, cz + dz
                clr = building_clearance(px, pz, buildings)
                if clr >= 4.0:
                    dist = math.hypot(dx, dz)
                    sc = -abs(dist - 18.0) + 0.2 * min(clr, 8.0)
                    if sc > best_score:
                        best_score = sc
                        best_church_pt = (px, pz)
        ch_x, ch_z = best_church_pt
        ch_yaw = math.atan2(-(cx - ch_x), -(cz - ch_z))
    else:
        ch_x, ch_z, ch_yaw = sx + 10.0, sz - 50.0, 0.0

    # Face spawn towards village core / north-east toward church & houses
    target_x, target_z = (church["centroid"][0], church["centroid"][1]) if church else (0.0, 0.0)
    # In Three.js looking along -Z when yaw=0: forward vector is (-sin(yaw), 0, -cos(yaw))
    spawn_yaw = math.atan2(-(target_x - sx), -(target_z - sz))

    # Mirador del Valle (south/west higher ground looking north over village & Pyrenees)
    mirador_pt = (-95.0, 95.0)
    for px, pz in [(-95.0, 95.0), (-80.0, 115.0), (-110.0, 80.0)]:
        if building_clearance(px, pz, buildings) >= 8.0:
            mirador_pt = (px, pz)
            break
    mir_yaw = math.atan2(-(0.0 - mirador_pt[0]), -(0.0 - mirador_pt[1]))

    # Ribera del Río Ara (downhill NE looking back up at Ligüerre de Ara)
    ribera_pt = (165.0, -145.0)
    for px, pz in [(165.0, -145.0), (140.0, -160.0), (185.0, -120.0)]:
        if building_clearance(px, pz, buildings) >= 8.0:
            ribera_pt = (px, pz)
            break
    rib_yaw = math.atan2(-(0.0 - ribera_pt[0]), -(0.0 - ribera_pt[1]))

    spawn = {
        "x": round(sx, 2),
        "z": round(sz, 2),
        "yaw": round(spawn_yaw, 4),
        "pitch": -0.02,
        "clearance": round(spawn_clr, 2),
    }

    pois = [
        {
            "id": "centro",
            "name": "Calle Única",
            "x": spawn["x"],
            "z": spawn["z"],
            "yaw": spawn["yaw"],
            "pitch": -0.02,
        },
        {
            "id": "iglesia",
            "name": "Iglesia",
            "x": round(ch_x, 2),
            "z": round(ch_z, 2),
            "yaw": round(ch_yaw, 4),
            "pitch": 0.08,
        },
        {
            "id": "mirador",
            "name": "Mirador",
            "x": round(mirador_pt[0], 2),
            "z": round(mirador_pt[1], 2),
            "yaw": round(mir_yaw, 4),
            "pitch": -0.08,
        },
        {
            "id": "ribera",
            "name": "Río Ara",
            "x": round(ribera_pt[0], 2),
            "z": round(ribera_pt[1], 2),
            "yaw": round(rib_yaw, 4),
            "pitch": 0.03,
        },
    ]

    print(f"    -> spawn=({spawn['x']}, {spawn['z']}) clearance={spawn['clearance']}m yaw={spawn['yaw']:.2f}")
    return spawn, pois


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    force = os.environ.get("FORCE_REFETCH") == "1"
    if force or not (OUT_DIR / "elev_inner.json").exists():
        fetch_elev_inner()
    else:
        print("1/6 Reusing existing elev_inner.json")
    if force or not (OUT_DIR / "elev_outer.json").exists():
        fetch_elev_outer()
    else:
        print("2/6 Reusing existing elev_outer.json")
    inner_path = OUT_DIR / "ortho_inner.jpg"
    if force or not inner_path.exists() or not (OUT_DIR / "ortho_outer.jpg").exists() or not (OUT_DIR / "ortho_minimap.jpg").exists():
        inner_img = fetch_orthos()
    else:
        print("3/6 Reusing existing ortho_*.jpg")
        inner_img = Image.open(inner_path).convert("RGB")
    buildings, meta = fetch_catastro()
    spawn, pois = compute_spawn_and_pois(buildings)
    trees = sample_trees(inner_img, buildings, spawn)

    village = {
        "name": "Ligüerre de Ara",
        "municipality": "Fiscal (Huesca)",
        "comarca": "Sobrarbe",
        "origin": {"E": ORIGIN_E, "N": ORIGIN_N, "Y": ORIGIN_Y, "crs": "EPSG:25830"},
        "minimapBbox": {
            "minX": round(739950.0 - ORIGIN_E, 2),
            "maxX": round(740380.0 - ORIGIN_E, 2),
            "minZ": round(-(4706860.0 - ORIGIN_N), 2),
            "maxZ": round(-(4706430.0 - ORIGIN_N), 2),
        },
        "meta": meta,
        "spawn": spawn,
        "pois": pois,
        "buildings": buildings,
        "trees": trees,
    }
    village_path = OUT_DIR / "village.json"
    village_path.write_text(json.dumps(village, ensure_ascii=False, separators=(",", ":")))
    print(f"\nDONE! Saved {village_path} ({village_path.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
