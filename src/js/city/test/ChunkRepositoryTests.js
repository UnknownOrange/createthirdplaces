import {assertEquals, assertResult, assertTrue, createMock, observeCalls, TestRunner} from '/test/lib/TestRunner.js'

import {createRotatedRectConfig} from '/render/lib/PolygonDisplayConfig.js';
import {createChunkRepository} from '/data/state/ChunkRepository.js'
import {ChunkFactory} from '/data/state/Chunk.js'

const BRIDGE_POINTS_1 = [
  {
    xPos:10,
    yPos:240
  },
  {
    xPos: 500,
    yPos: 240
  },
  {
    xPos: 500,
    yPos:260
  },
  {
    xPos:10,
    yPos:260
  }
]

const RIVER_POINTS = [
  {
    xPos:10,
    yPos:10
  },
  {
    xPos:500,
    yPos:10
  },
  {
    xPos:500,
    yPos:500,
  },
  {
    xPos:10,
    yPos:500
  }
]

export class ChunkRepositoryTests {

  #chunkFactory;
  #chunkRepository;
  #testUpdater;

  constructor(){
    this.#chunkFactory = new ChunkFactory();
  }

  beforeEach() {
		this.#chunkRepository = createChunkRepository(this.#chunkFactory);
  }

  getName(){
    return "chunk-repository-tests";
  }

  testHasCollision_twoEntitiesInSamePlace(){

    console.log("Hi");
		this.#chunkRepository.updateCollisionMap({
      entityType:"test",
      id:1,
			radius:5,
			xPos:20,
			yPos:20	
		})

		this.#chunkRepository.updateCollisionMap({
      entityType:"test",
      id:2,
			radius:5,
			xPos:30,
			yPos:30	
		})

		const collisionData = this.#chunkRepository.getCollisionData({
			id:2,
			radius:5,
			xPos:20,
			yPos:20
		});

		assertTrue(!collisionData.canMove);
		assertTrue(collisionData.hasCollision);
  }




}
