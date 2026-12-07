import Priyan from './Priyan'
import fallout from './assets/fallout.jpg'
import it from './assets/it.jpg'
import one from './assets/one.jpg'
import st from './assets/st.jpg'
import witcher from './assets/witcher.jpg'

function Course(){
    
    const courselist = [
        {
          name: "Fallout",
          price: 200,
          rating: 8.5,
          image: fallout

        },
        {
          name: "It",
          price: 120,
          rating: 6.5,
          image: it
        },
        {
          name: "One",
          price: 180,
          rating: 7.5,
          image: one
        },
        {
          name: "St",
          price: 100,
          rating: 5.5,
          image: st
        },
        {
          name: "Witcher",
          price: 200,
          rating: 9.5,
          image: witcher
        },
    ]
    
    const courses = courselist.map((priyan) =><Priyan key={priyan.name} name={priyan.name} price={priyan.price} rating={priyan.rating} image={priyan.image}/>)

    return(
        <>
        {courses}
        </>
    )
}

export default Course