import { Chunk } from "./Chunk.js";

/*Partition the map into chunks. Each chunk shouold reperesent a distinct
region. Logic in this class shoulo be independent of how the chunks are created.
The chunkData object passed into the constructor determines how the map is paritioned
into chunks
*/

class ChunkRepository {
  #chunkData;
  #disabledCollisions;

  constructor(chunkData) {
    this.#chunkData = chunkData;
    this.#disabledCollisions = new Map();
  }

  getCollisionMapSize() {
    return this.#chunkData.getCollisionMapSize();
  }

  getCollisionData(params) {
    const collisionData = {
			accelerationVector: {
				accelX: 0,
				accelY: 0
			},
      canMove: true,
      hasCollision: false,
      repelVector: {
        repelForceX: 0,
        repelForceY: 0,
        isEnabled: false,
      },
    };

    const chunkCollisionData = this.#chunkData.getCollisionData({
      disabledCollisions: this.#disabledCollisions,
      id: params.id,
      radius: params.radius,
      xPos: params.xPos,
      yPos: params.yPos,
    });

    //Movement through these types should be automatically allowed.
    let passableTypes = new Set();

    for (let i = 0; i < chunkCollisionData.length; i++) {
      const passable = chunkCollisionData[i].passableTypes;

      if (passable) {
        passableTypes = passableTypes.union(passable);
      }
    }

    for (let i = 0; i < chunkCollisionData.length; i++) {
      let chunkMoveEnabled = chunkCollisionData[i].canMove;

      if (chunkCollisionData[i].impassableTypes) {
        if (
          chunkCollisionData[i].impassableTypes.difference(passableTypes)
            .size === 0
        ) {
          chunkMoveEnabled = true;
        }
      }

      collisionData.canMove = chunkMoveEnabled && collisionData.canMove;
      collisionData.hasCollision =
        chunkCollisionData[i].hasCollision || collisionData.hasCollision;

      const repelVector = chunkCollisionData[i].repelVector;
      if (repelVector) {
        collisionData.repelVector.repelForceX += repelVector.repelForceX;
        collisionData.repelVector.repelForceY += repelVector.repelForceY;
        collisionData.repelVector.isEnabled = false;
      }

			const accelerationVector = chunkCollisionData[i].accelerationVector;

			if(accelerationVector){
				collisionData.accelerationVector.accelX += accelerationVector.accelX;
				collisionData.accelerationVector.accelY += accelerationVector.accelY;
			}
    }

    return collisionData;
  }

  updateCollisionMap(params) {
    this.#chunkData.updateCollisionMap(params);
  }

  updateCollisionMapForPolygon(params) {
    return this.#chunkData.updateCollisionMapForPolygon(params);
  }

  //TODO: Check for duplicates.
  disableCollisionsForEntityType({ disablingType, typeToDisable }) {
    if (!this.#disabledCollisions.has(disablingType)) {
      this.#disabledCollisions.set(disablingType, []);
    }
    this.#disabledCollisions.get(disablingType).push(typeToDisable);
  }
}

export function createChunkRepository(chunkFactory) {
  return new ChunkRepository(chunkFactory);
}
