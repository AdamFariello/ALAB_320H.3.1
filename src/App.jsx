import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

let array = [
  {
    name: 'Cait Yomorta',
    bio: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Natus placeat nostrum explicabo? Voluptatibus expedita saepe officia optio, commodi totam ratione laudantium ipsum porro molestias, quasi nulla minus vitae laboriosam corrupti Delectus inventore explicabo est odit incidunt rem a recusandae eum pariatur. Aperiam doloremque blanditiis harum voluptate animi fugit beatae asperiores quo, dignissimos sed illum veniam eum accusantium nulla quod voluptatum',
    scores: [
      {
        date: '2018-02-08',
        score: 77
      },
      {
        date: '2018-04-22',
        score: 92
      },
      {
        date: '2018-09-15',
        score: 68
      }
    ]
  },
  {
    name: 'Holly Baird',
    bio: 'Eum molestiae explicabo deserunt, maiores quod eaque omnis tenetur vero ducimus, magnam autem! Quia facere quaerat eum repudiandae dolorum eligendi iure quae. Eos id possimus accusantium, earum animi modi hic.',
    scores: [
      {
        date: '2018-12-14',
        score: 88
      },
      {
        date: '2019-01-09',
        score: 79
      },
      {
        date: '2019-02-23',
        score: 91
      },
      {
        date: '2019-03-01',
        score: 95
      }
    ]
  },
  {
    name: 'Wes Mungia',
    bio: 'Repudiandae veritatis recusandae quidem tenetur impedit, numquam incidunt enim, adipisci id cupiditate asperiores nam perferendis. Facere odit laborum ipsum autem repellendus natus eius doloremque ullam perferendis. Enim repellendus ut veniam?',
    scores: [
      {
        date: '2018-10-11',
        score: 62
      },
      {
        date: '2018-11-24',
        score: 74
      },
      /*  */{
        date: '2018-12-19',
        score: 85
      }
    ]
  }
]

function App() {
  //const [count, setCount] = useState(0)
  const [index, setIndex] = useState(0);


  function Learner(entry) {
    return(<>
      <h1>{entry.name}</h1>
      <h3>{entry.bio}</h3>
    </>);
  }

  function Score(entry) {
    let score = entry.scores;
    let scoreList = score.map(e => {
      return <ul>{e.date} -- {e.score}</ul>;
    })
    console.log(scoreList[0]);
    return(<>
      {...scoreList}
    </>);
  }

  function handleNext() {
    if (index == array.length - 1) {
      setIndex(0);
    } else {
      setIndex(index + 1);
    }
  }


  let entry = array[index]
  return (<>
    <Learner {...entry} />
    <Score {...entry} />
    <button onClick={handleNext}>next</button>
  </>)
}



export default App
