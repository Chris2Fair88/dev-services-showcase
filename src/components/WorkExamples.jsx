import { Link } from 'react-router-dom'
import BrowserFrame from './BrowserFrame'
import coffeeShopImg from '../assets/work/coffee-shop.webp'
import aroundTheUsImg from '../assets/work/around-the-us.webp'
import tempoImg from '../assets/work/tempo.webp'
import chatbotImg from '../assets/work/chatbot.webp'

const examples = [
  {
    id: 'coffee-shop',
    title: 'Coffee shop site',
    caption: 'Several sections, embedded video and working forms.',
    url: 'chris2fair88.github.io/se_project_coffeeshop',
    img: coffeeShopImg,
    alt: 'Screenshot of the Coffee Shop site hero section, showing the business name and a welcome message.',
  },
  {
    id: 'around-the-us',
    title: 'Around the US',
    caption: 'Pulls its content live from an online service.',
    url: 'chris2fair88.github.io/se_project_aroundtheus',
    img: aroundTheUsImg,
    alt: 'Screenshot of the Around the US gallery app showing two location cards, each with a photo pulled from a live API.',
  },
  {
    id: 'tempo',
    title: 'Tempo dashboard',
    caption: 'A music-school scheduling dashboard, shown with sample data.',
    url: 'chris2fair88.github.io/tempo',
    img: tempoImg,
    alt: 'Screenshot of the Tempo admin dashboard showing Overview, Quick Actions and Teachers cards, with a list of music teachers and their instruments.',
  },
  {
    id: 'chatbot-demo',
    title: 'Chatbot demo',
    caption: 'A working FAQ bot you can try.',
    url: 'chris2fair88.github.io/dev-services-showcase/chatbot-demo.html',
    img: chatbotImg,
    alt: 'Screenshot of the AI chatbot demo with the chat panel open, showing a greeting message and quick-reply topic buttons.',
  },
]

export default function WorkExamples() {
  return (
    <section className="work-examples" id="work">
      <div className="container">
        <div className="work-examples-header">
          <h2 className="section-title">Examples of my work</h2>
          <p className="section-sub">
            Projects I built, with screenshots. Want the technical details? See the{' '}
            <Link to="/recruiters/">recruiter page</Link>.
          </p>
        </div>
        <div className="work-examples-grid">
          {examples.map(e => (
            <div key={e.id} className="work-example">
              <span className="work-example-badge">My project</span>
              <h3 className="work-example-title">{e.title}</h3>
              <p className="work-example-caption">{e.caption}</p>
              <BrowserFrame url={e.url}>
                <img
                  src={e.img}
                  alt={e.alt}
                  width="1280"
                  height="720"
                  loading="lazy"
                  className="work-example-img"
                />
              </BrowserFrame>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
