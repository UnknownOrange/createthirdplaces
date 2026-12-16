class BuildControl {

	/**
		In this function, an enttity
		will determine if something
		should be built at current locatinon.   If true, then the entity will
		return an updater to start
		building something.
	**/
	getUpdater(entity){

		//TODO: Account for oter
		//entities.

		const roadConfig = getRoadBuildCOnfig(entity);
		if(shouldBuildRoad(entity,roadConfig).buildTime){
			return new ConstructionUpdater();
		}
	}

	getRoadBuildConfig(entity){
			
		return false;

/*
			TODO

			-Check if any existing roads are being built in same location.
			-Check for existing roads.
			-If valid, get road build config and start building road.
		*/

		const roadData = getRoadForLocation();
	
	}

	shouldBuildRoad(config){
		

	}

}
