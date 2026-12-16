
const DEFAULT_COLOR = "gray";
const DEFAULT_Z_INDEX = Number.MIN_INTEGER;
export function createPath(config){

	const displayConfig = {
		color:DEFAULT_COLOR,
		points:config.points,
		zIndex: DEFAULT_Z_INDEX
	}
	return new Entity({
		displayConfig:displayConfig
		entityType:"path"	
	})	
}


