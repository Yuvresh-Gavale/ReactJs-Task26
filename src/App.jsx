import './App.css'
import Card from './components/Card'

function App() {
const cardData = [
  {
    id: 1,
    title: 'Card-1',
    country: 'America',
    description: 'This is America box.',
    image: 'https://images.pexels.com/photos/35291222/pexels-photo-35291222.jpeg',
    color: '#00A3FF'
  },
  {
    id: 2,
    title: 'Card-2',
    country: 'India',
    description: 'This is India box.',
    image: 'https://images.pexels.com/photos/13832305/pexels-photo-13832305.jpeg',
    color: '#39FF14'
  },
  {
    id: 3,
    title: 'Card-3',
    country: 'Thailand',
    description: 'This is Thailand box.',
    image: 'https://images.pexels.com/photos/11384083/pexels-photo-11384083.jpeg',
    color: '#FF1493'
  },
  {
    id: 4,
    title: 'Card-4',
    country: 'China',
    description: 'This is China box.',
    image: 'https://images.pexels.com/photos/23914729/pexels-photo-23914729.jpeg',
    color: '#FF8C00'
  },
  {
    id: 5,
    title: 'Card-5',
    country: 'Australia',
    description: 'This is Australia box.',
    image: 'https://images.pexels.com/photos/18163161/pexels-photo-18163161.jpeg',
    color: '#A855F7'
  },
  {
    id: 6,
    title: 'Card-6',
    country: 'Russia',
    description: 'This is Russia box.',
    image: 'https://images.pexels.com/photos/10177712/pexels-photo-10177712.jpeg',
    color: '#00FFFF'
  },
  {
    id: 7,
    title: 'Card-7',
    country: 'Japan',
    description: 'This is Japan box.',
    image: 'https://images.pexels.com/photos/2366307/pexels-photo-2366307.jpeg',
    color: '#FFD700'
  },
  {
    id: 8,
    title: 'Card-8',
    country: 'Germany',
    description: 'This is Germany box.',
    image: 'https://images.pexels.com/photos/13009490/pexels-photo-13009490.jpeg',
    color: '#FF4D4D'
  },
  {
    id: 9,
    title: 'Card-9',
    country: 'Africa',
    description: 'This is Africa box.',
    image: 'https://images.pexels.com/photos/27622255/pexels-photo-27622255.jpeg',
    color: '#00FA9A'
  },
  {
    id: 10,
    title: 'Card-10',
    country: 'Italy',
    description: 'This is Italy box.',
    image: 'https://images.pexels.com/photos/10595144/pexels-photo-10595144.jpeg',
    color: '#C084FC'
  },
  {
    id: 11,
    title: 'Card-11',
    country: 'UAE',
    description: 'This is UAE box.',
    image: 'https://images.pexels.com/photos/32410197/pexels-photo-32410197.png',
    color: '#40E0D0'
  },
  {
    id: 12,
    title: 'Card-12',
    country: 'Spain',
    description: 'This is Spain box.',
    image: 'https://images.pexels.com/photos/22922031/pexels-photo-22922031.png',
    color: '#FF69B4'
  }
]

  return (
    <>
    {/* <div className="rainbow-border w-[300px] h-[300px]">
  <p className="text-white text-center mt-5">
    Rainbow Card
  </p>
</div> */}
      <h1 className="text-blue-400 text-center pt-10 ">All the cards are here.</h1>
      <Card cards={cardData} />
     
    </>
  )
}

export default App
