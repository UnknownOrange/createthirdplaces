export class Chunk {
  #collisionMap;

  constructor() {
    this.#collisionMap = new Map();
  }

  addEntity(id, config) {
    this.#collisionMap.set(id, config);
  }

  getCollisionData({ entityLocData, disabledCollisions=new Map(), id, radius, xPos, yPos }) {
    const collisionData = {
      canMove: true,
      hasCollision: false,
      passableTypes: new Set(),
    };

    const collidedTypes = new Set();
    const insidePolygons = new Set();
    const velocityChangeCollisions = [];

    let collisionVectors = new Map();

    this.#collisionMap.forEach((value, key) => {
      if (key !== id) {

        //Potential collision is with a circle.
        if (value.radius) {
          const xDist = Math.floor(value.xPos - xPos);
          const yDist = Math.floor(value.yPos - yPos);
          const distance = Math.hypot(xDist, yDist);

          if (distance < radius + value.radius) {
            collidedTypes.add(value.entityType);
            collisionData.hasCollision = true;

            if (!collisionVectors.has(value.entityType)) {
              collisionVectors.set(value.entityType, []);
            }

						if(entityLocData){
							const repelDistX = value.xPos - entityLocData.xPos;
							const repelDistY = value.yPos - entityLocData.yPos;
							const repelDist = Math.hypot(
								repelDistX,
								repelDistY
							);

							collisionVectors.get(value.entityType).push({
								distance: repelDist,
								radius: value.radius,
								xDist: repelDistX,
								yDist: repelDistY,
							});
						}
          }
        } else if (value.points) {
          //Potential collision is with a polygon
          let containsData = this.#polygonContains(
            value.points,
            radius,
            xPos,
            yPos,
          );

          if (!containsData.edgeCollision) {
            insidePolygons.add(value.entityType);
          }
          if (containsData.contains) {


            collisionData.hasCollision = true;
            //Colision is with an object that modifies velocity
            if(value.collisionVelocityChange){
              velocityChangeCollisions.push({
                collisionVelocityChange:value.collisionVelocityChange,
                config: {
                  collisionVectorX: value.xPos - xPos,
                  collisionVectorY: value.yPos - yPos,
                  velocityX: xPos - entityLocData.xPos,
                  velocityY: yPos - entityLocData.yPos
                }
              })
             }else {
              collidedTypes.add(value.entityType);
            }
          }

        } else {
          console.error("Invalid collision");
        }
      }
    });

    disabledCollisions.forEach((value, key) => {
      value.forEach((entityType) => {
        if (
          collidedTypes.has(entityType) &&
          collidedTypes.has(key) &&
          insidePolygons.has(key)
        ) {
          collisionData.passableTypes.add(entityType);
          collisionData.deletedType = entityType;
          collidedTypes.delete(entityType);
        }
      });
    });

    disabledCollisions.forEach((value, key) => {
      collidedTypes.delete(key);
      collisionData.passableTypes.add(key);
      collisionVectors.delete(key);
    });

    collisionData.collidedTypes = collidedTypes;

    if (collidedTypes.size > 0) {
      collisionData.canMove = false;
      collisionData.impassableTypes = collidedTypes;
      collisionData.repelVector = this.#getRepelVector(collisionVectors);
    } else {
      if(velocityChangeCollisions.length > 0){

        let accelX = 0;
        let accelY = 0; 

        for(let i=0;i<velocityChangeCollisions.length; i++){
          
          const accel = velocityChangeCollisions[i].collisionVelocityChange(
            velocityChangeCollisions[i].config
          )

          accelX+=accel.accelX;
          accelY+=accel.accelY; 
        }

        collisionData.accelerate = {
          accelX,
          accelY
        }
      }
    }

    return collisionData;
  }

  #getAccelerationVector(collisionVector){
  
  }

  #getRepelVector(collisionVectors) {
    let repelForceX = 0;
    let repelForceY = 0;

    collisionVectors.forEach((data) => {
      for (let i = 0; i < data.length; i++) {
        const force = data[i].radius / data[i].distance;
        repelForceX = repelForceX - data[i].xDist * force;
        repelForceY = repelForceY - data[i].yDist * force;
      }
    });

    return { repelForceX, repelForceY };
  }

  //Return function to check if a polygon contains a point using
  //Jordan curve theorem.
  #polygonContains(points, radius, xPos, yPos) {
    let edgeCollision = false;
    let intersections = 0;

    for (let i = 0; i < points.length; i++) {
      const curPoint = points[i];
      const nextPoint = points[(i + 1) % points.length];

      if (
        (curPoint.yPos < yPos && nextPoint.yPos > yPos) ||
        (curPoint.yPos > yPos && nextPoint.yPos < yPos)
      ) {
        const xSlope =
          (nextPoint.xPos - curPoint.xPos) / (nextPoint.yPos - curPoint.yPos);
        const intersectYDist = yPos - curPoint.yPos;
        const intersectX = curPoint.xPos + intersectYDist * xSlope;
        const intersectXDist = intersectX - xPos;

        const angle = Math.atan(intersectYDist / intersectXDist);
        const lineDist = intersectXDist * Math.sin(angle);

        if (Math.abs(lineDist) <= radius) {
          edgeCollision = true;
        }

        if (intersectX > xPos) {
          intersections++;
        }
      }
    }

    return {
      contains: intersections % 2 === 1,
      edgeCollision: edgeCollision,
    };
  }

  removeFromChunk(id) {
    this.#collisionMap.delete(id);
  }
}

export class ChunkFactory {
  createChunk() {
    return new Chunk();
  }
}
