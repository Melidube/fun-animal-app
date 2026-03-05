import '../AnimalShow.css';
import { useState } from "react";
import bird from "../assets/animals-images/bird.svg";
import cat from "../assets/animals-images/cat.svg";
import cow from "../assets/animals-images/cow.svg";
import dog from "../assets/animals-images/dog.svg";
import gator from "../assets/animals-images/gator.svg";
import heart from "../assets/animals-images/heart.svg";
import horse from "../assets/animals-images/horse.svg";

const svg = {
      bird: bird,
      cat: cat,
      cow: cow,
      dog: dog,
      gator: gator,
      heart: heart,
      horse: horse
}

export default function AnimalShow({ type }) {
    const [clicks, setClicks] = useState(0);

    const handleClick = () => {
          setClicks(clicks + 1);
    }
    
    return (
         <>
             <div className="animal-show" onClick={handleClick}>
                  <img className="animal" src={svg[type]} alt="animal" width="100" />
                  <img
                    className="heart" 
                   src={heart} 
                   alt="heart"
                   style={{ width: 10 + 10 * clicks + 'px'}}
                  />
             </div>
         </>
    );
}