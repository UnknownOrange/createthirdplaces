import {createCustomEntity} from '../../SimulationStarter.js';

import {PATH_ENTITY} from '../EntityTypes.js';

export class ConstructionUpdater {

	#buildTime;		
	#buildParams;	

	#constructionSite;
	#startTime
		
	constructor(config){
		this.#buildParams = config.buildPParams;
		this.#buildTime=config.buildTime;
	
		this.#constructionSite = createCustomEntity({
			...#this.#buildParams,
			entityType:CONSTRUCTION_ENTITY
		});
		this.#startTime = Date.now();	
	}

	isFinished() {	
		return Date.now() < this.#startTtime + this.#buildTime
	}

	//Spawns building on map
	complete(){
		this.#constructionSite.deleteEntity();
	}
}
