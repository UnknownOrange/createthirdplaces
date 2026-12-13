export function drawPolygon({ xPos, yPos, displayConfig, id, ctx }) {
  const points = displayConfig.points;

  ctx.beginPath();

  ctx.moveTo(xPos + points[0].xPos, yPos + points[0].yPos);

  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(xPos + points[i].xPos, yPos + points[i].yPos);
  }

  ctx.fillStyle = displayConfig.color;
  ctx.fill();
}

//Create a rotated rectange with angle specified in
//radians.
export function createRotatedRectConfig({
  angle,
  length,
  width,
  centerX,
  centerY,
}) {
  const config = {
    color: "#000000",
    shapeType: "polygon",
  };

  const bridgeWidth = Math.hypot(length, width) + 20;

  const edgeTan = width / length;

  const edgeAngleA = Math.atan(edgeTan);
  const edgeAngleB = Math.PI - edgeAngleA;
  const edgeAngleC = Math.PI + edgeAngleA;
  const edgeAngleD = 2 * Math.PI - edgeAngleA;

  const pointAngles = [edgeAngleA, edgeAngleB, edgeAngleC, edgeAngleD];

  const rotated = [];

  let offsetX = centerX ?? 0;
  let offsetY = centerY ?? 0;
  for (let i = 0; i < 4; i++) {
    const updatedAngle = pointAngles[i] + angle;
    const updatedTan = Math.tan(updatedAngle);

    rotated.push({
      xPos: Math.floor((bridgeWidth / 2) * Math.cos(updatedAngle)) + offsetX,
      yPos: Math.floor((bridgeWidth / 2) * Math.sin(updatedAngle)) + offsetY,
    });
  }

  config.points = rotated;
  return config;
}

export function createDefaultSquareConfig() {
  return structuredClone(DEFAULT_SQUARE_CONFIG);
}
