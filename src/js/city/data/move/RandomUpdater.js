import { DISPLAY_HEIGHT, DISPLAY_WIDTH } from "../../Config.js";

const MAX_VELOCITY = 2;

class RandomUpdater {
  static velocityX = new Map();
  static velocityY = new Map();

  update({ xPos, yPos, id, collisionDetector, radius, entityType }) {
    if (!RandomUpdater.velocityX.has(id)) {
      RandomUpdater.velocityX.set(id, Math.random() * 20 - 10);
      RandomUpdater.velocityY.set(id, Math.random() * 20 - 10);
    } else {
      let accX = Math.random() / 2 - 0.25;
      let accY = Math.random() / 2 - 0.25;

      let updatedVelocityX = RandomUpdater.velocityX.get(id) + accX;
      let updatedVelocityY = RandomUpdater.velocityY.get(id) + accY;

      if (updatedVelocityX > MAX_VELOCITY) {
        updatedVelocityX = MAX_VELOCITY;
      }

      if (updatedVelocityY > MAX_VELOCITY) {
        updatedVelocityY = MAX_VELOCITY;
      }

      if (updatedVelocityX < -1 * MAX_VELOCITY) {
        updatedVelocityX = -1 * MAX_VELOCITY;
      }

      if (updatedVelocityY < -1 * MAX_VELOCITY) {
        updatedVelocityY = -1 * MAX_VELOCITY;
      }

      RandomUpdater.velocityX.set(id, updatedVelocityX);
      RandomUpdater.velocityY.set(id, updatedVelocityY);
    }

    let velocityX = RandomUpdater.velocityX.get(id);
    let velocityY = RandomUpdater.velocityY.get(id);
    let newX = xPos + velocityX;
    let newY = yPos + velocityY;

    if (newX >= DISPLAY_WIDTH) {
      newX = DISPLAY_WIDTH - 1;
      RandomUpdater.velocityX.set(id, RandomUpdater.velocityX.get(id) * -1);
    }
    if (newX <= 0) {
      newX = 1;
      RandomUpdater.velocityX.set(id, RandomUpdater.velocityX.get(id) * -1);
    }
    if (newY >= DISPLAY_HEIGHT) {
      newY = DISPLAY_HEIGHT - 1;
      RandomUpdater.velocityY.set(id, RandomUpdater.velocityY.get(id) * -1);
    }
    if (newY <= 0) {
      newY = 1;
      RandomUpdater.velocityY.set(id, RandomUpdater.velocityY.get(id) * -1);
    }

    const collisionConfig = {
      entityType: entityType,
      id: id,
      radius: radius,
      xPos: newX,
      yPos: newY,
    };

    const collisionData = collisionDetector.getCollisionData(collisionConfig);

    let moveAngle = Math.atan(velocityX / Math.abs(velocityY));
    const speed = Math.hypot(velocityX, velocityY);

    if (velocityX < 0) {
      moveAngle = Math.PI - moveAngle;
    }

    if (collisionData.canMove) {
      const validDirections = collisionData.validDirections;

      let validDirection = true;
      //If the array of valid directions is empty, all directions are valid.
      if (false && validDirections.length > 0) {
        let closestAngle = -1;
        let closestDiff = -1;
        for (let i = 0; i < validDirections.length; i++) {
          const diff = Math.abs(validDirections[i] - moveAngle);

          if (closestDiff === -1 || diff < closestDiff) {
            closestDiff = diff;
            closestAngle = validDirections[i];
          }
        }

        if ((closestDiff * 180) / Math.PI > 1) {
          let updatedVelocityX = Math.cos(closestAngle) * speed;
          let updatedVelocityY = Math.sin(closestAngle) * speed;
          RandomUpdater.velocityX.set(id, updatedVelocityX);
          RandomUpdater.velocityY.set(id, updatedVelocityY);

          validDirection = false;

          collisionConfig.xPos = xPos + updatedVelocityX;
          collisionConfig.yPos = yPos + updatedVelocityY;
          collisionDetector.updateCollisionMap(collisionConfig);

          return {
            xPos: collisionConfig.xPos,
            yPos: collisionConfig.yPos,
          };
        }
      }

      if (validDirection) {
        collisionDetector.updateCollisionMap(collisionConfig);

        return {
          xPos: newX,
          yPos: newY,
        };
      }
    }

    const repelVector = collisionData.repelVector;
    if (repelVector.isEnabled) {
      const magnitude = Math.hypot(
        repelVector.repelForceX,
        repelVector.repelForceY,
      );

      velocityX += (speed * 1.1 * repelVector.repelForceX) / magnitude;
      velocityY += (speed * 1.1 * repelVector.repelForceY) / magnitude;
    }

    //Make a random direction change if no repel vector is defined.
    else {
      moveAngle = moveAngle + (Math.random() - 0.5);
      velocityX = Math.cos(moveAngle) * speed;
      velocityY = Math.sin(moveAngle) * speed;
    }
    RandomUpdater.velocityX.set(id, velocityX);
    RandomUpdater.velocityY.set(id, velocityY);
    return {
      xPos: xPos,
      yPos: yPos,
    };
  }

  getUpdatesPerSecond() {
    return 20;
  }

	isFinished(){
		return false;
	}
}

export const RANDOM_UPDATER = new RandomUpdater();
