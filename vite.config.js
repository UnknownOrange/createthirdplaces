import { defineConfig,loadEnv } from "vite";
import { dirname, resolve} from "node:path";
import { fileURLToPath } from "node:url";
import handlebars from "vite-plugin-handlebars";
import fs from 'node:fs';
import {globSync} from 'glob';

const buildConfig = {
  plugins: [
    handlebars({
      partialDirectory: resolve(__dirname, "src/partials"),
    }),
  ],
  root: "src/",
  publicDir: "../public",
  build: {
    cssCodeSplit: false,
    emptyOutDir: true,
    outDir: "../dist",
    rollupOptions: {
      input: {        
        about: resolve(__dirname, "src/about.html"),
        apiEndpoints: resolve(__dirname, "src/tech/apiEndpoints.html"),
       
        boardListing: resolve(__dirname, "src/dc/boardListing.html"),

        contribute: resolve(__dirname, "src/contribute.html"),
        decentralizedEventHosting: resolve(__dirname, "src/events/decentralizedEventHosting.html"),
        eventTechOverview: resolve(__dirname, "src/events/techOverview.html"),
        
        locationMapListing: resolve(__dirname, "src/locationMapListing.html"),

        main: resolve(__dirname, "src/index.html"),
        otherWebsites: resolve(__dirname, "src/otherWebsites.html"),

        places: resolve(__dirname, "src/events/meetupProblems.html"),
      	publicHealth: resolve(__dirname,"src/publicHealth.html"),
        recommendedBooks: resolve(__dirname,"src/recommendedBooks.html"),
        rejectedIdeas: resolve(__dirname,"src/ideas/rejectedIdeas.html"),

        search: resolve(__dirname,"src/search/index.html"),
        support: resolve(__dirname, "src/support.html"),

        techStrategy: resolve(__dirname, "src/tech/techStrategy.html"),
        toasterTrouble: resolve(__dirname, "src/toasterTrouble.html"),
        wordCardGenerator: resolve(__dirname, "src/wordCardGenerator.html"),

        civicTech: resolve(__dirname, "src/tech/civicTech.html"),
        databaseDesign: resolve(__dirname, "src/tech/databaseDesign.html"),
        framework: resolve(__dirname, "src/tech/placesjs.html"),
        gettingStarted: resolve(__dirname, "src/tech/placesjs/gettingStarted.html"),
        goals: resolve(__dirname, "src/tech/placesjs/goals.html"),
        tips: resolve(__dirname, "src/tech/placesjs/tips.html"),
        
      },
	
    },
  },
}

if(process.env.NODE_ENV === 'development'){
  const update=
  	{	
	    alias:{	
			  '/js/globalProd.js': resolve(__dirname, '/js/spellCheck.js')
				}	
    }
  buildConfig['resolve'] =  update;
}

Object.assign(buildConfig['build']['rollupOptions']['input'],
	globSync([
		'src/articles/social/riddles/index.html',
    'src/articles/social/puns/index.html',
    'src/articles/social/index.html',
		'src/articles/*.html',
		'src/tech/**/*.html'
	])
)
export default defineConfig(buildConfig);

