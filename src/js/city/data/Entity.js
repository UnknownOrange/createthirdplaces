import { DEFAULT_ENTITY } from "/js/city/data/EntityTypes.js";
import { PLACE_UPDATER } from "../PlaceUpdater.js";

class EmptyCollisionService {
  hasCollision() {
    return false;
  }
  updateCollisionMap() {}
}

const emptyCollisionService = new EmptyCollisionService();

export class Entity {
  static numCreated = 0;

  #canMove;
  #collisionService;
	#customActions;

  #displayConfig;
  #entityType;
  #id;
  #moveUpdater;
  #radius;
  #runPid;
  #xPos;
  #yPos;

  constructor({
    collisionService,
    displayConfig,
    entityType,
    errorHandler,
    moveUpdater,
    xPos,
    yPos,
  }) {
    this.#displayConfig = displayConfig;

    this.#entityType = entityType ?? DEFAULT_ENTITY;
    this.#id = Entity.numCreated;
    Entity.numCreated++;

		this.#moveUpdater = [];
    this.#moveUpdater.push(moveUpdater)
    this.#radius = this.#displayConfig.radius;
    this.#xPos = xPos;
    this.#yPos = yPos;

    this.#collisionService = collisionService ?? emptyCollisionService;

    this.#collisionService.updateCollisionMap({
      entityType: this.#entityType,
      id: this.#id,
      radius: this.#radius,
      xPos: this.#xPos,
      yPos: this.#yPos,
    });

		this.#customActions = [];

    this.#runPid = setInterval(() => {
      try {

				for(let i=0;i<this.#customActions.length;i++){
					const update = this.#customActions[i].getUpdater({
						collisionService:collisionService,
						entity:this
					});
					if(update){
						this.#moveUpdater.push(update);
					}
				}
				const updater = this.#moveUpdater[this.#moveUpdater.length-1];
        const newLoc = updater.update({
          entityType: this.#entityType,
          id: this.#id,
          collisionService: this.#collisionService,
          radius: this.#radius,
          xPos: this.#xPos,
          yPos: this.#yPos,
        });

        //An entity may not change position.
        if (newLoc) {
          this.#xPos = newLoc.xPos;
          this.#yPos = newLoc.yPos;
          this.#canMove = true;
        } else {
          this.#canMove = false;
        }

        PLACE_UPDATER.update({
          displayConfig: this.#displayConfig,
					entityType: this.#entityType,
          id: this.#id,
          xPos: this.#xPos,
          yPos: this.#yPos,
        });

				if(updater.isFinished()){
					updater.complete();
					this.#moveUpdater.pop();		
				}

      } catch (e) {
        errorHandler.handleError({
          errorData: e,
          intervalPid: this.#runPid,
          message: `Error when updating entity #${this.#id}`,
        });
      }
    }, 1000 / moveUpdater.getUpdatesPerSecond());
		
		PLACE_UPDATER.addRunData({
			entityType: this.#entityType,
			id: this.#id,
			pid: this.#runPid,
		})
  }

	addCustomAction(customAction){
		this.#customActions.push[customAction];
	}

  canMove() {
    return this.#canMove;
  }

  getId() {
    return this.#id;
  }

	deleteEntity(){
		//TODO: Delete
	}

  //Defaults to display config for now, since that represents the physical
  //entity.
  getBoundingPolygon() {
    if (this.#displayConfig.shapeType === "polygon") {
      const curPoints = [];

      const points = this.#displayConfig.points;
      for (let i = 0; i < points.length; i++) {
        curPoints.push({
          xPos: points[i].xPos + this.#xPos,
          yPos: points[i].yPos + this.#yPos,
        });
      }
      return curPoints;
    } else {
      errorHandler.handleError({
        errorData: newError(),
        intervalPid: this.#runPid,
        message: `Bounding polygon not supported for entity`,
      });
    }
  }

	getType(){
		return this.#entityType;
	}
}
