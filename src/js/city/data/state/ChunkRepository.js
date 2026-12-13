
import {Chunk} from "./Chunk.js";

/*Partition the map into chunks. Each chunk shouold reperesent a distinct
region. Logic in this class shoulo be independent of how the chunks are created.
The chunkData object passed into the constructor determines how the map is paritioned
into chunks
*/

class ChunkRepository {
 
  #chunkData
  #disabledCollisions;

  constructor(chunkData){
    this.#chunkData = chunkData;  
    this.#disabledCollisions = new Map();
  }

  getCollisionMapSize(){
    return this.#chunkData.getCollisionMapSize();
  }

  getCollisionData({ id, radius, xPos, yPos}) {

    const collisionData = {
      canMove: true,
      hasCollision: false,
      repelVector:{
        repelForceX:0,
        repelForceY:0,
        isEnabled: false
      }
    };

    const chunkCollisionData = this.#chunkData.getCollisionData({
      disabledCollisions:this.#disabledCollisions,
      id:id,
      radius:radius,
      xPos:xPos,
      yPos:yPos
    })

    for(let i=0; i<chunkCollisionData.length;i++){
      
      collisionData.canMove = chunkCollisionData.canMove && collisionData.canMove;
      collisionData.hasCollision = chunkCollisionData.hasCollision || collisionData.hasCollision;
	
      const repelVector = chunkCollisionData.repelVector;
      if(repelVector){
        collisionData.repelVector.repelForceX+=repelVector.repelForceX;
        collisionData.repelVector.repelForceY+=repelVector.repelForceY;
        collisionData.repelVector.isEnabled = true;
      }			
    }
    return collisionData;
  }

  updateCollisionMap(params) {
    this.#chunkData.updateCollisionMap(params)
  }
 
  updateCollisionMapForPolygon(params){ 
    return this.#chunkData.updateCollisionMapForPolygon(params);
  }

	//TODO: Check for duplicates.
  disableCollisionsForEntityType({disablingType,typeToDisable}){
		if(!this.#disabledCollisions.has(disablingType)){
			this.#disabledCollisions.set(disablingType,[]);
		}
		this.#disabledCollisions.get(disablingType).push(typeToDisable);
  }

}

export function createChunkRepository(chunkFactory){
  return new ChunkRepository(chunkFactory);
}

