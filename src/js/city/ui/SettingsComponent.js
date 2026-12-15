import {StaticComponent} from '/js/shared/lib/places-js-v0-1-2.js';

export class SettingsComponent extends StaticComponent{

	constructor(){
		
		super();	
		const updateSettings = () => {
			console.log("Hi");
		}

		this.setClickEvents({
			updateSettings: updateSettings
		});
	}
}
