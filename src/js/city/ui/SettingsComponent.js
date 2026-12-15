import {StaticComponent} from '/js/shared/lib/places-js-v0-1-2.js';

import {restartSimulation} from '/js/city/SimulationStarter.js';

export class SettingsComponent extends StaticComponent{

	constructor(){
		
		super();	
		const updateSettings = () => {
			const value = document.getElementById("entity-count").value;
			restartSimulation(value);
		}

		this.setClickEvents({
			updateSettings: updateSettings
		});
	}
}
