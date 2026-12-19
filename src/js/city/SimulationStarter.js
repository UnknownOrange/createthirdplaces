import {
  CANVAS_ID,
  CELL_SIZE,
  DISPLAY_HEIGHT,
  DISPLAY_WIDTH,
} from "./Config.js";
import { createChunkRepository } from "/js/city/data/state/ChunkRepository.js";
import { ChunkFactory } from "/js/city/data/state/Chunk.js";
import { ChunkGrid } from "/js/city/data/state/ChunkGrid.js";
import { NO_MOVE_UPDATER } from "/js/city/data/move/NoMoveUpdater.js";
import { PLACE_STORE, PLACE_UPDATER } from "/js/city/PlaceUpdater.js";
import { PERSON_ENTITY } from "/js/city/data/EntityTypes.js";
import { RANDOM_UPDATER } from "/js/city/data/move/RandomUpdater.js";

import { Entity } from "/js/city/data/Entity.js";

import { createCollisionService } from "/js/city/data/service/CollisionService.js";
import { createDefaultCircleConfig } from "/js/city/render/lib/CircleDisplayConfig.js";
import { createLogger } from "/js/city/Logger.js";
import { createRiver } from "/js/city/data/WaterGenerator.js";
import { init } from "/js/city/render/lib/CanvasRender.js";

let entities = [];

const chunkGrid = new ChunkGrid({
	cellSize: CELL_SIZE,
	chunkFactory: new ChunkFactory(),
	displayHeight: DISPLAY_HEIGHT,
	displayWidth: DISPLAY_WIDTH,
});

const CHUNK_REPOSITORY = createChunkRepository(chunkGrid);

const spawnCollisionDetector = createCollisionService({
	entityLocRepository: CHUNK_REPOSITORY,
	config: {
		radius: 3,
	},
});

// Deprecated
export function restartSimulation(count) {
  console.warn("This function is deprecated");
	PLACE_UPDATER.removeEntities((data)=>{
		return data.entityType === "person"
	});

	createEntities(count);
}

export function startSimulation() {
   entities.concat(
    createRiver({
      chunkRepository: CHUNK_REPOSITORY,
      mapHeight: DISPLAY_HEIGHT,
      mapWidth: DISPLAY_WIDTH,
    }),
  );
  
  const createNum = (new URLSearchParams(window.location.search)).get("entity-count") ?? 500; 
	createEntities(createNum);

  PLACE_UPDATER.start();
  init({
    canvasId: CANVAS_ID,
    displayHeight: DISPLAY_HEIGHT,
    displayWidth: DISPLAY_WIDTH,
    store: PLACE_STORE,
  });
}
export function createCustomEntity(config){
	const entity = new Entity({
		...config,
		collisionService: createCollisionService({
					entityLocRepository: CHUNK_REPOSITORY,
		})
	})
}
function createEntities(num){

	for (let i = 0; i < num; i++) {
		const spawnLoc = spawnCollisionDetector.generateEmptyPoint({
			height: DISPLAY_HEIGHT,
			width: DISPLAY_WIDTH,
		});

		if (!spawnLoc) {
			continue;
		}
		let xPos = spawnLoc.xPos;
		let yPos = spawnLoc.yPos;

		const config = createDefaultCircleConfig();
		const errorHandler = createLogger();
		if (xPos > DISPLAY_WIDTH / 2) {
			config.color = "#008000";
		} else {
			config.color = "#800080";
		}
		const entity = new Entity({
				collisionService: createCollisionService({
					entityLocRepository: CHUNK_REPOSITORY,
					config: { radius: 4 },
				}),
				displayConfig: config,
				entityType: PERSON_ENTITY,
				errorHandler: errorHandler,
				moveUpdater: RANDOM_UPDATER,
				xPos: xPos,
				yPos: yPos
		})

		//entity.addCustomAction(new BuildControl());
		console.warn("Building not enabled yet");

		entities.push(entity);
	}
}
