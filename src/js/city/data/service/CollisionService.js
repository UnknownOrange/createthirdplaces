import { CELL_SIZE, DISPLAY_HEIGHT, DISPLAY_WIDTH } from "/js/city/Config.js";

const DEFAULT_RANDOM_MAX = 5;

class CollisionService {
  #config;
  #entityLocRepository;

  constructor(params) {
    this.#config = params.config;
    this.#entityLocRepository = params.entityLocRepository;
  }

  generateEmptyPoint({ height, width, checks }) {
    const radius = this.#config.radius;
    const maxChecks = checks ?? DEFAULT_RANDOM_MAX;
    for (let i = 0; i < maxChecks; i++) {
      const x = Math.floor(Math.random() * width);
      const y = Math.floor(Math.random() * height);

      if (
        !this.getCollisionData({
          radius: radius,
          xPos: x,
          yPos: y,
        }).hasCollision
      )
      return { xPos: x, yPos: y };
    }
  }

  getCollisionData({ id, xPos, yPos }) {
    const radius = this.#config.radius;

		//console.log("Id:"+id);
    return this.#entityLocRepository.getCollisionData({
      xPos,
      yPos,
      id,
      radius,
    });
  }

  updateCollisionMap({ id, entityType, xPos, yPos }) {
    const radius = this.#config.radius;
    if (!id && id !== 0) {
      throw new Error("Invalid id ${id} for collision map");
    }

    return this.#entityLocRepository.updateCollisionMap({
      entityType,
      id,
      radius,
      xPos,
      yPos,
    });
  }

  updateCollisionMapForPolygon(params) {
    return this.#entityLocRepository.updateCollisionMapForPolygon(params);
  }

  disableCollisionsForEntityType(config) {
    this.#entityLocRepository.disableCollisionsForEntityType(config);
  }
}

export function createCollisionService(params) {
  return new CollisionService(params);
}
