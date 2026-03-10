import { Button, Container, Spinner } from 'react-bootstrap'
import logoSimpsons from './assets/logoSimpsons.png'
import Frase from './components/Frase'
import { useEffect, useState } from 'react'

function App() {
 
  const [frase, setFrase] = useState({});
  const [mostrarSpinner, setMostrarSpinner] = useState(true);

  useEffect(() => {
  obtenerFrase();
  }, [])
  
  const obtenerFrase = async () => {
    try {
      setMostrarSpinner(true);
      const respuesta = await fetch("https://thesimpsonsapi.com/api/characters");
      const datos = await respuesta.json();
      console.log(datos.results);
      
      const personajes = datos.results;
      const personajeRandom = personajes[Math.floor(Math.random() * personajes.length)]

      setMostrarSpinner(false)

      setFrase(personajeRandom)
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
    <Container className='text-center my-5'>
      <img src={logoSimpsons} alt="logo de los simpsons" className="w-50"/>
      {mostrarSpinner ? (
      <div>
        <Spinner animation='grow' variant='light' />
      </div>
      ) : (
      <Frase frase={frase}></Frase>
      )}
      <Button variant='warning' className='mt-4' onClick={() => obtenerFrase()}>Enviar</Button>
    </Container>
      
    </>
  )
}

export default App
