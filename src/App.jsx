import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Destinations from './components/sections/Destinations'
import Quiz from './components/sections/Quiz'
import BookingForm from './components/sections/BookingForm'
import ChatWidget from './components/chatbot/ChatWidget'

export default function App() {
  return (
    <div className="min-h-screen bg-luxury-black text-cream">
      <Header />
      <main>
        <Hero />
        <Destinations />
        <Quiz />
        <BookingForm />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  )
}
