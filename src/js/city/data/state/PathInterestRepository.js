
const MULTIPLIER = 100;
const SAMPLE_SIZE = 10;
export class PathInterestRepository {

	#pathInterestData;

	constructor(){
    this.#pathInterestData = []; 
	}

	update(data){
    this.#pathInterestData = []

    for(let i=0;i<data.length;i++){
      if(data[i].canMove){
        this.#pathInterestData.push({
          xPos:data[i].xPos,
          yPos:data[i].yPos
        });
      }
    }	
	}

  /*
   * Represented as average of 1/(distance^2) for a random sample of locations.
   */
  getInterestLevel({xPos,yPos}){
    
    let res = 0;
    for(let i=0;i<SAMPLE_SIZE;i++){
      const idx = Math.floor(Math.random()*this.#pathInterestData.length);
      const item = this.#pathInterestData[idx];

      res+=1/(
        Math.pow((item.xPos-xPos)/100,2)+
        Math.pow((item.yPos-yPos)/100,2)+
        0.1
      );
    }
    return res/SAMPLE_SIZE;
  }

}

