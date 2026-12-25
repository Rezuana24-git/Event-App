import './App.css'
import { Route , Routes} from 'react-router'
import About from './pages/About'
import CreateEvent from './pages/CreateEvent'
import EventDetail from './pages/EventDetail'
import EventList from './pages/EventList'
import NotFound from './pages/NotFound'
function App() {

  return (
    <Routes>
      <Route path='/' element={<About />}/>
      <Route path='/createEvent' element={<CreateEvent />}/>
      <Route path='/events/:id' element={<EventDetail />}/>
      <Route path='/eventList' element={<EventList />}/>
      <Route path='/*' element={<NotFound />}/>
    </Routes>
  )
}

export default App
