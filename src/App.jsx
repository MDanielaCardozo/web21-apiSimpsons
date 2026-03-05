import { Button, Container, Spinner } from 'react-bootstrap'
import './App.css'
import logoSimpsons from './assets/logoSimpsons.png'
import Frase from './components/Frase'

function App() {
  

  return (
    <>
    <Container className='text-center my-5'>
      <img src={logoSimpsons} alt="logo de los simpsons" className="w-50"/>
      <div>
        <Spinner animation='grow' variant='light' />
      </div>
      <Frase></Frase>
      <Button variant='warning' className='mt-4'>Enviar</Button>
    </Container>
      
    </>
  )
}

export default App
