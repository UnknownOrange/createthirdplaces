
export class ConstructionUpdater {


	#buildTime;	
	
	#startTime
		
	constructor(config){

		this.#buildTime=config.buildTime;
		this.#startTime = Date.now();
	}

	isFinished() {	
		return Date.now() < this.#startTtime + this.#buildTime
	}
}
