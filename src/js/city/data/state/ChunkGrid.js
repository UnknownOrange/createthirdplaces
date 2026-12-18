export class ChunkGrid {
  #cellSize;
  #chunkMap;
  #coordinateMap;

  #displayHeight;
  #displayWidth;

  #lastCheckedSize;
  #lastSizeCheckTime;

  #numChunksX;
  #numChunksY;

  constructor({ cellSize, chunkFactory, displayHeight, displayWidth }) {
    this.#cellSize = cellSize;
    this.#chunkMap = [];
    this.#coordinateMap = new Map();

    this.#displayHeight = displayHeight;
    this.#displayWidth = displayWidth;

    this.#numChunksX = Math.ceil(displayWidth / cellSize);
    this.#numChunksY = Math.ceil(displayHeight / cellSize);

    for (let x = 0; x < displayWidth; x += cellSize) {
      const col = [];
      for (let y = 0; y < displayHeight; y += cellSize) {
        col.push(chunkFactory.createChunk());
      }
      this.#chunkMap.push(col);
    }
  }

  getCollisionMapSize() {
    if (Date.now() - this.#lastSizeCheckTime < 1000) {
      return this.#lastCheckedSize;
    }
    let size = 0;
    for (let x = 0; x * this.#cellSize < this.#displayWidth; x++) {
      for (let y = 0; y * this.#cellSize < this.#displayHeight; y++) {
        size += collisionMap[x][y].size;
      }
    }

    this.#lastSizeCheckTime = Date.now();
    console.log(size);
    this.#lastCheckedSize = size;
    return size;
  }

  getCollisionData({ disabledCollisions, id, xPos, yPos, radius }) {
    const { startX, endX, startY, endY } = this.#getGridBoundingBoxLocs({
      xPos,
      yPos,
      radius,
    });

    const collisionData = [];
    for (let x = startX; x < endX; x++) {
      for (let y = startY; y < endY; y++) {

        const chunkCollisionData = this.#chunkMap[x][y].getCollisionData({
					entityLocData:this.#coordinateMap.get(id), 
					disabledCollisions: disabledCollisions,
          id: id,
          radius: radius,
          xPos: xPos,
          yPos: yPos,
        });

        collisionData.push(chunkCollisionData);
      }
    }
    return collisionData;
  }

  updateCollisionMap({ id, entityType, xPos, yPos, radius }) {
    if (this.#coordinateMap.has(id)) {
      const boundingLocs = this.#getGridBoundingBoxLocs({
        xPos: this.#coordinateMap.get(id).xPos,
        yPos: this.#coordinateMap.get(id).yPos,
        radius,
      });

      const oldStartX = boundingLocs.startX;
      const oldEndX = boundingLocs.endX;
      const oldStartY = boundingLocs.startY;
      const oldEndY = boundingLocs.endY;

      for (let x = oldStartX; x < oldEndX; x++) {
        for (let y = oldStartY; y < oldEndY; y++) {
          this.#chunkMap[x][y].removeFromChunk(id);
        }
      }
    }

    this.#coordinateMap.set(id, {
      entityType: entityType,
      xPos: xPos,
      yPos: yPos,
    });

    const newBoundingLocs = this.#getGridBoundingBoxLocs({
      xPos: xPos,
      yPos: yPos,
      radius,
    });
    const startX = newBoundingLocs.startX;
    const endX = newBoundingLocs.endX;

    const startY = newBoundingLocs.startY;
    const endY = newBoundingLocs.endY;

    for (let x = startX; x < endX; x++) {
      for (let y = startY; y < endY; y++) {
        this.#chunkMap[x][y].addEntity(id, {
          entityType,
          radius,
          xPos,
          yPos,
        });
      }
    }
  }

  updateCollisionMapForPolygon({ id, entityType, points, validDirections }) {
    //Get bounding box.
    let xBoundA = points[0].xPos;
    let xBoundB = points[0].xPos;

    let yBoundA = points[0].yPos;
    let yBoundB = points[0].yPos;

    for (let i = 1; i < points.length; i++) {
      if (points[i].xPos < xBoundA) {
        xBoundA = points[i].xPos;
      }

      if (points[i].yPos < yBoundA) {
        yBoundA = points[i].yPos;
      }

      if (points[i].xPos > xBoundB) {
        xBoundB = points[i].xPos;
      }

      if (points[i].yPos > yBoundB) {
        yBoundB = points[i].yPos;
      }
    }


    let startX = Math.max(0, Math.floor(xBoundA / this.#cellSize));
    let startY = Math.max(0, Math.floor(yBoundA / this.#cellSize));
    let endX = Math.min(Math.ceil(xBoundB / this.#cellSize), this.#numChunksX);
    let endY = Math.min(Math.ceil(yBoundB / this.#cellSize), this.#numChunksY);

    for (let x = startX; x < endX; x++) {
      for (let y = startY; y < endY; y++) {
        this.#chunkMap[x][y].addEntity(id, {
          entityType: entityType,
          points: points,
          validDirections: validDirections,
        });
      }
    }
  }

  #getGridBoundingBoxLocs({ xPos, yPos, radius }) {
    const centerX = Math.floor(xPos / this.#cellSize);
    const centerY = Math.floor(yPos / this.#cellSize);

    const startX = Math.max(0, Math.floor(centerX - radius / this.#cellSize));

    const endX = Math.min(
      this.#numChunksX,
      Math.ceil(centerX + radius / this.#cellSize),
    );

    const startY = Math.max(0, Math.floor(centerY - this.#cellSize));

    const endY = Math.min(
      this.#numChunksY,
      Math.ceil(centerY + this.#cellSize),
    );

    return { startX, endX, startY, endY };
  }
}
