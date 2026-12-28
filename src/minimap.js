/**
 * Interactive PNOA minimap with real Catastro footprints, live player heading cone,
 * and click-to-teleport navigation.
 */
export function createMinimap(canvas, villageData, onTeleport) {
  const ctx = canvas.getContext('2d');
  const bbox = villageData.minimapBbox;
  const img = new Image();
  let imgReady = false;
  img.onload = () => {
    imgReady = true;
  };
  img.src = './data/ortho_minimap.jpg';

  function worldToMap(x, z) {
    const u = (x - bbox.minX) / (bbox.maxX - bbox.minX);
    const v = (z - bbox.minZ) / (bbox.maxZ - bbox.minZ);
    return [u * canvas.width, v * canvas.height];
  }

  function mapToWorld(mx, my) {
    const rect = canvas.getBoundingClientRect();
    const u = mx / rect.width;
    const v = my / rect.height;
    return [
      bbox.minX + u * (bbox.maxX - bbox.minX),
      bbox.minZ + v * (bbox.maxZ - bbox.minZ),
    ];
  }

  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const [wx, wz] = mapToWorld(e.clientX - rect.left, e.clientY - rect.top);
    onTeleport(wx, wz);
  });

  function render(playerX, playerZ, yaw, selectedId) {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    if (imgReady) {
      ctx.drawImage(img, 0, 0, w, h);
      // Slight dim for crisp vector overlay contrast
      ctx.fillStyle = 'rgba(12, 16, 18, 0.22)';
      ctx.fillRect(0, 0, w, h);
    } else {
      ctx.fillStyle = '#252c28';
      ctx.fillRect(0, 0, w, h);
    }

    // Draw real Catastro footprints
    for (const b of villageData.buildings) {
      const isSelected = b.id === selectedId;
      for (const p of b.parts) {
        if (!p.exterior || p.exterior.length < 3) continue;
        ctx.beginPath();
        p.exterior.forEach(([px, pz], idx) => {
          const [mx, my] = worldToMap(px, pz);
          if (idx === 0) ctx.moveTo(mx, my);
          else ctx.lineTo(mx, my);
        });
        ctx.closePath();
        if (isSelected) {
          ctx.fillStyle = 'rgba(217, 155, 82, 0.78)';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.5;
        } else if (b.isChurch) {
          ctx.fillStyle = 'rgba(229, 173, 106, 0.65)';
          ctx.strokeStyle = 'rgba(255, 245, 224, 0.9)';
          ctx.lineWidth = 1;
        } else {
          ctx.fillStyle = 'rgba(235, 226, 210, 0.42)';
          ctx.strokeStyle = 'rgba(20, 22, 24, 0.6)';
          ctx.lineWidth = 0.7;
        }
        ctx.fill();
        ctx.stroke();
      }
    }

    // Draw player direction cone + dot
    const [px, py] = worldToMap(playerX, playerZ);
    const clampedX = Math.max(8, Math.min(w - 8, px));
    const clampedY = Math.max(8, Math.min(h - 8, py));

    // Forward vector in world XZ: (-sin(yaw), -cos(yaw)); map Y matches +Z
    const fx = -Math.sin(yaw);
    const fz = -Math.cos(yaw);
    const ang = Math.atan2(fz, fx);

    ctx.save();
    ctx.translate(clampedX, clampedY);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 22, -0.45, 0.45);
    ctx.closePath();
    ctx.fillStyle = 'rgba(217, 155, 82, 0.38)';
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(clampedX, clampedY, 4.6, 0, Math.PI * 2);
    ctx.fillStyle = '#d99b52';
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
  }

  return { render };
}
