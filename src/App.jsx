import React, { useState, useEffect, useRef } from 'react'
import { Calendar, MapPin, Clock, Users, Heart, ExternalLink, Github, Twitter, Instagram, Linkedin, Mic, Award, Smartphone, Sparkles } from 'lucide-react'
import './App.css'

// Import JSON data
import speakersData from './data/devfest2026/speakers.json'
import sponsorsData from './data/devfest2026/sponsors.json'
import communitiesData from './data/devfest2026/communities.json'
import volunteersData from './data/devfest2026/volunteers.json'
import organizersData from './data/devfest2026/organizers.json'

// DevFest Countdown Timer Component
function DevFestCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const eventDate = new Date('2026-12-05T09:45:00')
      const now = new Date()
      const difference = eventDate - now

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24)
        const minutes = Math.floor((difference / 1000 / 60) % 60)
        const seconds = Math.floor((difference / 1000) % 60)
        
        setTimeLeft({ days, hours, minutes, seconds })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    calculateTimeLeft()
    const interval = setInterval(calculateTimeLeft, 1000)
    
    return () => clearInterval(interval)
  }, [])

  const isEventPassed = timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0

  return (
    <div className="devfest-countdown">
      <h3 className="countdown-title">Faltam</h3>
      <div className="countdown-display">
        <div className="countdown-item">
          <span className="countdown-number">{timeLeft.days}</span>
          <span className="countdown-label">Dias</span>
        </div>
        <div className="countdown-item">
          <span className="countdown-number">{timeLeft.hours}</span>
          <span className="countdown-label">Horas</span>
        </div>
        <div className="countdown-item">
          <span className="countdown-number">{timeLeft.minutes}</span>
          <span className="countdown-label">Min</span>
        </div>
        <div className="countdown-item">
          <span className="countdown-number">{timeLeft.seconds}</span>
          <span className="countdown-label">Seg</span>
        </div>
      </div>
      {isEventPassed && (
        <div className="event-started">
          🎉 O DevFest começou!
        </div>
      )}
    </div>
  )
}

const App = () => {
  const [activeTrack, setActiveTrack] = useState('agenda-geral')
  const [selectedSpeaker, setSelectedSpeaker] = useState(null)
  const speakerDialogRef = useRef(null)
  const showAgendaDetails = true

  const openSpeakerDialog = (speaker) => {
    if (!speaker || speaker.isPlaceholderSlot) return
    setSelectedSpeaker(speaker)
    if (speakerDialogRef.current && !speakerDialogRef.current.open) {
      speakerDialogRef.current.showModal()
    }
  }

  useEffect(() => {
    const dialog = speakerDialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
    }
    dialog.addEventListener('close', handleClose)

    // Fallback for browsers without closedby="any" support
    let cleanupLightDismiss = () => {}
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const handleBackdropClick = (event) => {
        if (event.target !== dialog) return
        const rect = dialog.getBoundingClientRect()
        const isDialogContent = (
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width
        )
        if (isDialogContent) return
        dialog.close()
      }
      dialog.addEventListener('click', handleBackdropClick)
      cleanupLightDismiss = () => dialog.removeEventListener('click', handleBackdropClick)
    }

    return () => {
      dialog.removeEventListener('close', handleClose)
      cleanupLightDismiss()
    }
  }, [])

  // Event schedule data
  const eventSchedule = [
    { time: '09H00 - 09H45', activity: 'Credenciamento & Coffee', description: 'Recepção dos participantes, entrega de materiais e coffee break de boas-vindas' },
    { time: '09H45 - 10H25', activity: 'Intro / Abertura', description: 'Cerimônia de abertura oficial do evento' },
    { time: '10H30', activity: 'Início das palestras', description: 'Início das apresentações no Palco Principal e trilhas simultâneas' },
    { time: '12H00 - 13H45', activity: 'Almoço', description: 'Intervalo para almoço (por conta dos participantes)', note: '*' },
    { time: '14H00', activity: 'Retorno Palestras + Início Trilhas', description: 'Continuação das apresentações nas trilhas' },
    { time: '15H30 - 16H00', activity: 'Coffee Break', description: 'Intervalo para coffee break e networking' },
    { time: '16H50 - 17H00', activity: 'Encerramento + Sorteios', description: 'Cerimônia de encerramento e premiação' }
  ]

  // Kids track schedule (6-15 anos - MV Cultura Maker)
  const kidsSchedule = [
    {
      time: '10H30 - 11H50',
      label: '1º Período',
      activity: 'Desenvolvimento de um Game',
      description: 'Uma experiência de criação de jogos, explorando a criatividade, a lógica e o universo da tecnologia.',
      icon: '🎮',
      type: 'programming'
    },
    {
      time: '12H00 - 13H45',
      label: 'Intervalo',
      activity: 'Intervalo para almoço',
      description: 'As crianças deverão permanecer acompanhadas pelos responsáveis.',
      icon: '🍽️',
      type: 'break'
    },
    {
      time: '14H00 - 15H30',
      label: '2º Período',
      activity: 'Montagem do Carro Maker',
      description: 'Atividade prática de construção de um carro Maker, estimulando a experimentação, a criatividade e o aprendizado através da montagem.',
      icon: '🚗',
      type: 'maker'
    },
    {
      time: '15H30 - 16H00',
      label: 'Intervalo',
      activity: 'Coffee break',
      description: 'Intervalo para alimentação e descanso.',
      icon: '☕',
      type: 'break'
    },
    {
      time: '16H00 - 16H30',
      label: '3º Período',
      activity: 'Customização do Carro Maker',
      description: 'Momento de colocar a imaginação em prática, personalizando o carro construído e dando uma identidade única à sua criação.',
      icon: '🎨',
      type: 'maker'
    },
    {
      time: '16H30',
      label: 'Encerramento',
      activity: 'Encerramento das atividades',
      description: 'As crianças receberão um Certificado de Pequeno Inventor.',
      icon: '🏅',
      type: 'closing'
    }
  ]

  // Kids Little track schedule (2-5 anos - Unimate Maker)
  const kidsLittleSchedule = [
    {
      kind: 'period',
      period: '1º Período',
      theme: 'Meu Amigo Robô',
      time: '10H30 - 11H50',
      icon: '🤖',
      activities: [
        { time: '10H30 - 10H40', activity: 'Acolhida', description: 'Acolhida e adaptação ao ambiente.' },
        { time: '10H40 - 11H10', activity: 'Meu Amigo Robô', description: 'Contação de história e criação de robôs com materiais recicláveis.' },
        { time: '11H10 - 11H30', activity: 'Construindo com Kid K’NEX', description: 'Construção de robôs com peças de robótica estrutural.' },
        { time: '11H30 - 11H50', activity: 'Desafio dos Pequenos Inventores', description: 'Jogos educativos, números, cores, formas e memória.' }
      ]
    },
    {
      kind: 'milestone',
      time: '12H00 - 13H45',
      icon: '🍽️',
      activity: 'Intervalo para almoço',
      description: 'As crianças deverão permanecer acompanhadas pelos responsáveis.',
      variant: 'break'
    },
    {
      kind: 'period',
      period: '2º Período',
      theme: 'Um Natal de Construções e Descobertas',
      time: '14H00 - 15H30',
      icon: '🎄',
      activities: [
        { time: '14H00 - 14H30', activity: 'Desafio das Cores: A Rena do Papai Noel', description: 'Identificação de cores, quantidades e construção.' },
        { time: '14H30 - 15H10', activity: 'Meu Papai Noel Iluminado', description: 'Pintura e decoração de um cartão com LED.' },
        { time: '15H10 - 15H30', activity: 'A Casa do Papai Noel', description: 'Construção criativa com peças de robótica estrutural.' }
      ]
    },
    {
      kind: 'milestone',
      time: '15H30 - 16H00',
      icon: '☕',
      activity: 'Coffee break',
      description: 'Intervalo para alimentação e descanso.',
      variant: 'break'
    },
    {
      kind: 'period',
      period: '3º Período',
      theme: 'Uma Experiência de Neve',
      time: '16H00 - 16H40',
      icon: '❄️',
      activities: [
        { time: '16H00 - 16H10', activity: 'Tempestade de Neve', description: 'Experiência visual e de descoberta.' },
        { time: '16H10 - 16H40', activity: 'Neve nas Minhas Mãos', description: 'Experiência sensorial com produção de neve, decoração e montagem de um potinho para levar para casa.' }
      ]
    },
    {
      kind: 'milestone',
      time: '16H40',
      icon: '🏅',
      activity: 'Encerramento das atividades',
      description: 'As crianças poderão levar suas produções para casa e receberão um Certificado de Pequeno Inventor.',
      variant: 'closing'
    }
  ]

  const kidsLocationInfo = {
    text: 'A Trilha Kids fica no 1º Andar (Térreo) do Parque de Inovação Tecnológica (PIT), com acesso pelo Corredor das Salas Nexus, logo acima da Praça de Alimentação.',
    mapUrl: 'https://devfestsjc.ai.studio/'
  }

  const getSpeakerTracks = (speaker) => {
    if (!speaker || !speaker.track) return []
    return (Array.isArray(speaker.track) ? speaker.track : [speaker.track]).filter(Boolean)
  }

  const speakerHasTrack = (speaker, ...targetTracks) => {
    const tracks = getSpeakerTracks(speaker)
    return targetTracks.some(target => tracks.includes(target))
  }

  // Get available tracks with scheduled talks
  const availableTracks = [
    {
      id: 'agenda-geral',
      name: 'AGENDA GERAL',
      icon: '📅',
      type: 'schedule'
    },
    {
      id: 'principal',
      name: 'PALCO PRINCIPAL',
      subtitle: 'MARCO ANTONIO',
      stageTitle: 'Palco Principal - Marco Antonio',
      icon: '🚀',
      speakers: speakersData.speakers.filter(speaker => speakerHasTrack(speaker, 'Principal') && speaker.talk && speaker.talk.time)
    },
    {
      id: 'expert', 
      name: 'TRILHA EXPERT',
      subtitle: 'DR. CARLOS',
      stageTitle: 'Trilha Expert - Dr. Carlos',
      icon: '💻',
      speakers: speakersData.speakers.filter(speaker => speakerHasTrack(speaker, 'Expert', 'Experts') && speaker.talk && speaker.talk.time)
    },
    {
      id: 'junior',
      name: 'TRILHA JUNIOR',
      subtitle: 'SALA 3',
      stageTitle: 'Trilha Junior - Sala 3',
      icon: '🌱',
      speakers: speakersData.speakers.filter(speaker => speakerHasTrack(speaker, 'Junior', 'Start') && speaker.talk && speaker.talk.time)
    },
    {
      id: 'community',
      name: 'TRILHA COMMUNITY',
      subtitle: 'AUDITÓRIO 3',
      stageTitle: 'Trilha Community - Auditório 3',
      icon: '👥',
      speakers: speakersData.speakers.filter(speaker => speakerHasTrack(speaker, 'Community') && speaker.talk && speaker.talk.time)
    },
    {
      id: 'workshop',
      name: 'TRILHA WORKSHOP',
      subtitle: 'SALA NEXUS',
      stageTitle: 'Trilha Workshop - Sala Nexus',
      icon: '🛠️',
      speakers: speakersData.speakers
        .filter(speaker => speakerHasTrack(speaker, 'Workshop') && speaker.talk && (speaker.talk.workshopTime || speaker.talk.time))
        .map(speaker => ({
          ...speaker,
          talk: {
            ...speaker.talk,
            time: speaker.talk.workshopTime || speaker.talk.time,
            duration: speaker.talk.workshopDuration || speaker.talk.duration,
            title: speaker.talk.workshopTitle || speaker.talk.title || 'Workshop Prático'
          }
        }))
    },
    {
      id: 'pit',
      name: 'TRILHA PIT',
      subtitle: 'SALA 2',
      stageTitle: 'Trilha PIT - Sala 2',
      icon: '💡',
      speakers: speakersData.speakers.filter(speaker => speakerHasTrack(speaker, 'PIT', 'Trilha PIT') && speaker.talk && speaker.talk.time)
    },
    {
      id: 'kids',
      name: 'TRILHA KIDS',
      subtitle: '6 A 15 ANOS',
      icon: '👶',
      type: 'kids'
    },
    {
      id: 'kids-little',
      name: 'TRILHA KIDS',
      subtitle: '2 A 5 ANOS',
      icon: '🎨',
      type: 'kids-little'
    },
  ].filter(track => track.type === 'schedule' || track.type === 'kids' || track.type === 'kids-little' || (track.speakers && track.speakers.length > 0))

  const renderTrackSpeakers = (...trackNames) => {
    const trackSpeakers = speakersData.speakers.filter(speaker => speakerHasTrack(speaker, ...trackNames))
    return (
      <div className="track-speakers-photos">
        {trackSpeakers.map((speaker) => (
          <button
            key={speaker.id}
            type="button"
            className="track-speaker-avatar-btn"
            onClick={() => openSpeakerDialog(speaker)}
            aria-label={`Ver detalhes de ${speaker.name}`}
            title={speaker.name}
          >
            <img
              src={speaker.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(speaker.name)}&size=120&background=4285f4&color=ffffff&bold=true&format=png`}
              style={{ objectPosition: speaker.imagePosition }}
              alt={speaker.name}
              className="track-speaker-avatar"
              onError={(e) => {
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(speaker.name)}&size=120&background=4285f4&color=ffffff&bold=true&format=png`
              }}
            />
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <nav className="nav">
          <div className="container">
            <div className="nav-content">
              <div className="logo">
                <img src="/images/gdg-logo.svg" alt="GDG" className="logo-img" onError={(e) => e.target.style.display = 'none'} />
                <span className="logo-text">DevFest São José dos Campos</span>
              </div>
              <div className="nav-links">
                <a href="#app-evento">App do Evento</a>
                <a href="#trilhas">Trilhas</a>
                <a href="#palestrantes">Palestrantes</a>
                <a href="#agenda">Agenda</a>
                <a href="#local">Local</a>
                <a href="#ingressos" className="btn btn-primary text-color-white">Ingressos</a>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">DevFest São José dos Campos 2026</h1>
            <p className="hero-subtitle">
              Prepare-se para um novo ciclo de aprendizado, networking e inovação com a comunidade tech da região.
              O DevFest 2026 reunirá especialistas, comunidades e participantes em um dia completo de conteúdo e conexão.
            </p>
            <div className="hero-info">
              <div className="info-item">
                <Calendar className="icon" />
                <span>5 de Dezembro, 2026</span>
              </div>
              <div className="info-item">
                <MapPin className="icon" />
                <span>PiT - Parque Tecnológico - São José dos Campos</span>
              </div>
              <div className="info-item">
                <Clock className="icon" />
                <span>09h às 17h</span>
              </div>
            </div>

            <small>* Evento sem fins lucrativos</small>
            <DevFestCountdown />
            <div className="hero-actions">
              <a href="#ingressos" className="btn btn-primary">
                <ExternalLink className="icon" />
                Garantir Ingresso
              </a>
              <a href="#palestrantes" className="btn btn-secondary">Saiba Mais</a>
            </div>
          </div>
        </div>
      </section>

      {/* App do Evento Section */}
      <section id="app-evento" className="section event-app" aria-labelledby="event-app-title">
        <div className="container">
          <div className="event-app-wrapper">
            <article className="event-app-card">
              <div className="event-app-content">
                <span className="event-app-badge">
                  <Sparkles size={16} aria-hidden="true" />
                  App Oficial • DevFest SJC 2026
                </span>
                <h2 id="event-app-title" className="event-app-title">
                  Acesse nosso app do evento
                </h2>
                <p className="event-app-description">
                  Tenha a experiência completa do DevFest São José dos Campos na palma da mão: consulte a programação em tempo real, encontre salas e trilhas no mapa interativo do PIT e explore todos os palestrantes.
                </p>
                <ul className="event-app-features">
                  <li>
                    <Calendar size={18} aria-hidden="true" />
                    <span>Agenda por trilha e horários</span>
                  </li>
                  <li>
                    <MapPin size={18} aria-hidden="true" />
                    <span>Mapa interativo do evento</span>
                  </li>
                  <li>
                    <Users size={18} aria-hidden="true" />
                    <span>Guia de palestrantes e salas</span>
                  </li>
                </ul>
                <div className="event-app-actions">
                  <a
                    href="https://devfestsjc.ai.studio/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-large event-app-cta"
                  >
                    <Smartphone size={20} aria-hidden="true" />
                    Acesse nosso app do evento
                    <ExternalLink size={18} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="event-app-visual" aria-hidden="true">
                <div className="event-app-phone">
                  <div className="event-app-phone-notch" />
                  <div className="event-app-phone-screen">
                    <div className="event-app-phone-icon">
                      <Smartphone size={36} />
                    </div>
                    <span className="event-app-phone-name">DevFest SJC 2026</span>
                    <span className="event-app-phone-url">devfestsjc.ai.studio</span>
                    <div className="event-app-phone-pills">
                      <span>Agenda</span>
                      <span>Mapa</span>
                      <span>Trilhas</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Video do Último Ano */}
      <section className="section last-year-video">
        <div className="container">
          <div className="last-year-video-card">
            <div className="last-year-video-content">
              <h2 className="section-title">Veja como foi o último ano</h2>
              <p>
                Reviva a energia do DevFest passado e descubra o que torna esse encontro tão especial para a comunidade.
              </p>
            </div>
            <div className="last-year-video-frame">
              <iframe
                src="https://www.youtube.com/embed/z8Y_sI15u28?start=2"
                title="DevFest São José dos Campos - Último ano"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trilhas Section */}
      <section id="trilhas" className="section trilhas">
        <div className="container">
          <h2 className="section-title">Trilhas Simultâneas</h2>
          <div className="tracks-grid">
            <div className="track-card">
              {renderTrackSpeakers('Principal')}
              <h3>Principal</h3>
              <p>Descubra as últimas tendências em desenvolvimento por especialistas da área.
              </p>
              <ul className="track-topics">
                <li>GDE (Google Developer Expert)</li>
                <li>Web Development</li>
                <li>IA (Inteligência Artificial)</li>
              </ul>
            </div>
            <div className="track-card">
              {renderTrackSpeakers('Expert')}
              <h3>Expert</h3>
              <p>Explore uso de tecnologias avançadas e arquitetura no desenvolvimento para o dia a dia.
              </p>
              <ul className="track-topics">
                <li>Arquitetura & Engenharia</li>
                <li>Agentes de IA & Cloud</li>
                <li>Infraestrutura & Backend</li>
              </ul>
            </div>
            <div className="track-card">
              {renderTrackSpeakers('Junior')}
              <h3>Junior</h3>
              <p>Mergulhe no mundo do desenvolvimento e descubra as melhores práticas para sua carreira.</p>
              <ul className="track-topics">
                <li>Dicas de carreira</li>
                <li>Segurança & Engenharia</li>
                <li>Inovação & Produto</li>
              </ul>
            </div>
            <div className="track-card">
              {renderTrackSpeakers('Community')}
              <h3>Community</h3>
              <p>Das comunidades de desenvolvedores parceiras diretamente para o DevFest.</p>
              <ul className="track-topics">
                <li>Comunidades de desenvolvedores</li>
                <li>Experiências de produção</li>
                <li>Segurança & Sistemas</li>
              </ul>
            </div>
            <div className="track-card">
              {renderTrackSpeakers('Workshop')}
              <h3>Workshop</h3>
              <p>Sessões práticas e mão na massa para aprender e explorar tecnologias na prática.</p>
              <ul className="track-topics">
                <li>Flutter & Dart</li>
                <li>Desenvolvimento Multiplataforma</li>
                <li>Prática Guiada</li>
              </ul>
            </div>
            <div className="track-card">
              {speakersData.speakers.some(s => speakerHasTrack(s, 'PIT', 'Trilha PIT')) ? (
                renderTrackSpeakers('PIT', 'Trilha PIT')
              ) : (
                <div className="track-speakers-photos">
                  <img src="images/sponsors/pit-logo.jpeg" alt="Trilha PIT" className="track-pit-logo" />
                </div>
              )}
              <h3>Trilha PIT</h3>
              <p>Trilha organizada pelo PIT, Parque de Inovação Tecnológica São José dos Campos.</p>
              <ul className="track-topics">
                <li>Tecnologia</li>
                <li>Inovação</li>
                <li>Empreendedorismo</li>
              </ul>
            </div>
          </div>
        </div>
      </section>


      {/* Trilha Kids Section */}
      <section id="trilha-kids-destaque" className="section trilha-kids-destaque">
        <div className="container">
          <h2 className="section-title">Trilha Kids</h2>
          <div className="volunteers-content">
          <div className="volunteers-image">
              <img 
                src="images/kid-track.jpeg" 
                alt="Trilha Kids" 
                style={{ borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
              />
            </div>
              <div className="volunteers-text">
              <h3>Ambiente Inclusivo 👶🎨⚙️</h3>
              <p>Pensando em um ambiente inclusivo, vocês podem trazer suas crianças para viver um dia de descobertas e criatividade!</p>
              <ul style={{ textAlign: 'left', marginTop: '16px', lineHeight: '1.6' }}>
                <li><strong>2 a 5 anos (Unimate Maker):</strong> experiências lúdicas e educativas sem telas, com contação de história, robótica estrutural, jogos e experimentação sensorial.</li>
                <li><strong>6 a 15 anos (MV Cultura Maker):</strong> desenvolvimento de um game, montagem e customização de um Carro Maker na prática.</li>
                <li><strong>Localização:</strong> 1º Andar (Térreo) do Parque de Inovação Tecnológica (PIT), com acesso pelo Corredor das Salas Nexus, logo acima da Praça de Alimentação.</li>
              </ul>
              <br/>
              <small style={{ display: 'block', textAlign: 'left', color: '#666' }}>
                * Os pais são 100% responsáveis pelas crianças durante o evento (inclusive nos intervalos de almoço e coffee break).<br/>
                ** O ingresso Kids é gratuito e exclusivo para crianças de participantes inscritos.<br/>
                *** Para adquirir o ingresso da criança, é necessário informar o número de inscrição do responsável.
              </small>
            </div>
            
          </div>
        </div>
      </section>


      {/* Hub de Carreiras Section */}
      {/* <section id="hub-carreiras" className="section hub-carreiras" style={{ backgroundColor: 'var(--light-bg, #f8f9fa)' }}>
        <div className="container">
          <h2 className="section-title">Hub de Carreiras Cluster TIC</h2>
          <div className="volunteers-content">
            <div className="volunteers-text">
              <h3>Impulsione o seu futuro!</h3>
              <p>Um espaço dedicado à sua carreira, onde você poderá conhecer novas empresas e descobrir grandes oportunidades no mercado de tecnologia.</p>
            </div>
            <div className="volunteers-image">
              <img 
                src="images/hub-carrear.jpeg" 
                alt="Hub de Carreiras Cluster TIC" 
                style={{ borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
              />
            </div>
          </div>
        </div>
      </section> */}

      {/* Agenda Section */}
      <section id="agenda" className="section agenda">
        <div className="container">
          <h2 className="section-title">Agenda</h2>
          {showAgendaDetails ? (
            <div className="agenda-tabs-container">
              {/* Tabs Navigation */}
              <div className="tabs-navigation">
                {availableTracks.map((track) => (
                  <button
                    key={track.id}
                    className={`tab-button ${activeTrack === track.id ? 'active' : ''} ${track.type === 'kids' || track.type === 'kids-little' ? 'kids-tab' : ''}`}
                    onClick={() => setActiveTrack(track.id)}
                  >
                    <span className="tab-icon">{track.icon}</span>
                    <div className="tab-text">
                      <span className="tab-name">{track.name}</span>
                      {track.subtitle && (
                        <span className="tab-subtitle">{track.subtitle}</span>
                      )}
                    </div>
                    {track.type !== 'schedule' && track.type !== 'kids' && track.type !== 'kids-little' && (
                      <span className="tab-count">{track.speakers.length}</span>
                    )}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="tab-content">
                {availableTracks.map((track) => (
                  <div
                    key={track.id}
                    className={`agenda-track ${activeTrack === track.id ? 'active' : ''}`}
                  >
                    <div className="agenda-content">
                      {/* Agenda Geral */}
                      {track.type === 'schedule' ? (
                        <div className="general-schedule">
                          <div className="schedule-header">
                            <h3>Programação do DevFest São José dos Campos 2026</h3>
                            <p>5 de Dezembro - PiT Parque Tecnológico</p>
                          </div>
                          <div className="schedule-grid">
                            {eventSchedule.map((item, index) => (
                              <div key={index} className="schedule-item general-item">
                                <div className="schedule-time">
                                  <span className="time general-time">{item.time}</span>
                                </div>
                                <div className="schedule-content general-content">
                                  <div className="activity-info">
                                    <h3>{item.activity}</h3>
                                    <p>{item.description}</p>
                                    {item.note && (
                                      <p className="activity-note">* por conta dos participantes</p>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                          <div className="coffee-break-info">
                            <p><strong>Coffee break garantido:</strong> 9h00 às 9h50 e 15h30 às 16h00</p>
                          </div>
                        </div>
                      ) : track.type === 'kids' ? (
                        /* Trilha Kids (6-15 anos) */
                        <div className="kids-schedule">
                          <div className="schedule-header">
                            <h3>Trilha Kids – MV Cultura Maker</h3>
                            <p>Um dia de criatividade, tecnologia e aprendizado na prática! As crianças terão a oportunidade de desenvolver um game, construir e personalizar seu próprio carro Maker, explorando habilidades de raciocínio lógico, criatividade e resolução de problemas.</p>
                            <p className="kids-conductor">Condução: <strong>Tio Marquinhos (Marcus Valerio) – MV Cultura Maker</strong></p>
                            <div className="partnership-info">
                              <img src="images/sponsors/mv-maker.png" alt="MV Cultura Maker" className="partner-logo"
                                   onError={(e) => {
                                     e.target.style.display = 'none'
                                   }} />
                            </div>
                          </div>
                          <div className="instructor-section">
                            <div className="instructor-card instructor-card--kids">
                              <div className="instructor-avatar">
                                <img src="images/speakers/marcus.jpeg" alt="Tio Marquinhos (Marcus Valerio)"
                                     onError={(e) => {
                                       e.target.src = `https://ui-avatars.com/api/?name=Marcus+Valerio&size=120&background=34a853&color=ffffff&bold=true&format=png`
                                     }} />
                              </div>
                              <div className="instructor-info">
                                <h4>Tio Marquinhos (Marcus Valerio)</h4>
                                <span className="instructor-org">MV Cultura Maker · 6 a 15 anos</span>
                              </div>
                            </div>
                          </div>
                          <div className="schedule-grid">
                            {kidsSchedule.map((item) => (
                              <div key={`${item.time}-${item.activity}`} className={`schedule-item kids-item kids-item--${item.type}`}>
                                <div className="schedule-time">
                                  <span className="kids-item-label">{item.label}</span>
                                  <span className="time kids-time">{item.time}</span>
                                </div>
                                <div className="schedule-content kids-content">
                                  <div className="activity-info">
                                    <h3>
                                      <span className={`activity-type ${item.type}`} aria-hidden="true">
                                        {item.icon}
                                      </span>
                                      {item.activity}
                                    </h3>
                                    <p>{item.description}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                          <div className="kids-info">
                            <p><strong>Faixa etária:</strong> 6 a 15 anos</p>
                            <p><strong>Onde encontrar:</strong> {kidsLocationInfo.text}</p>
                            <p><strong>Responsabilidade:</strong> Os pais são 100% responsáveis pelas crianças durante o evento</p>
                            <a
                              href={kidsLocationInfo.mapUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="kids-map-link"
                            >
                              <MapPin size={16} aria-hidden="true" />
                              Ver no mapa do evento
                              <ExternalLink size={14} aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      ) : track.type === 'kids-little' ? (
                        /* Trilha Kids Little (2-5 anos) */
                        <div className="kids-little-schedule">
                          <div className="schedule-header">
                            <h3>Trilha Kids – Unimate Maker</h3>
                            <p>Um dia de descobertas para pequenos inventores! A proposta é oferecer experiências lúdicas e educativas que envolvam criatividade, construção, jogos, experimentação e descobertas. Tudo de forma prática, sem telas e sem programação.</p>
                            <p className="kids-conductor">Condução: <strong>Nathalia Braga – Unimate Maker</strong></p>
                            <div className="partnership-info">
                              <img src="images/sponsors/mv-maker-kid.jpeg" alt="Unimate Maker" className="partner-logo unimate"
                                   onError={(e) => {
                                     e.target.style.display = 'none'
                                   }} />
                            </div>
                          </div>
                          <div className="instructor-section">
                            <div className="instructor-card">
                              <div className="instructor-avatar">
                                <img src="images/speakers/natalia.jpeg" alt="Nathalia Braga"
                                     onError={(e) => {
                                       e.target.src = `https://ui-avatars.com/api/?name=Nathalia+Braga&size=120&background=ff6b9d&color=ffffff&bold=true&format=png`
                                     }} />
                              </div>
                              <div className="instructor-info">
                                <h4>Nathalia Braga</h4>
                                <span className="instructor-org">Unimate Maker · 2 a 5 anos</span>
                              </div>
                            </div>
                          </div>
                          {kidsLittleSchedule.map((entry) => (
                            entry.kind === 'period' ? (
                              <div key={entry.period} className="kids-little-period">
                                <div className="kids-little-period-header">
                                  <span className="kids-little-period-label">{entry.period} · {entry.time}</span>
                                  <h4>
                                    <span className="activity-type robotics" aria-hidden="true">{entry.icon}</span>
                                    {entry.theme}
                                  </h4>
                                </div>
                                <div className="schedule-grid">
                                  {entry.activities.map((item) => (
                                    <div key={item.time} className="schedule-item kids-little-item robotics">
                                      <div className="schedule-time">
                                        <span className="time kids-little-time">{item.time}</span>
                                      </div>
                                      <div className="schedule-content kids-little-content">
                                        <div className="activity-info">
                                          <h3>{item.activity}</h3>
                                          <p className="activity-description">{item.description}</p>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ) : (
                              <div key={`${entry.time}-${entry.activity}`} className="kids-little-milestone">
                                <div className={`schedule-item kids-little-item kids-little-item--${entry.variant}`}>
                                  <div className="schedule-time">
                                    <span className="time kids-little-time">{entry.time}</span>
                                  </div>
                                  <div className="schedule-content kids-little-content">
                                    <div className="activity-info">
                                      <h3>
                                        <span className="activity-type robotics" aria-hidden="true">{entry.icon}</span>
                                        {entry.activity}
                                      </h3>
                                      <p className="activity-description">{entry.description}</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )
                          ))}
                          <div className="kids-little-info">
                            <p><strong>Faixa etária:</strong> 2 a 5 anos</p>
                            <p><strong>Formato:</strong> três períodos com oficinas independentes</p>
                            <p><strong>Onde encontrar:</strong> {kidsLocationInfo.text}</p>
                            <p><strong>Responsabilidade:</strong> Os pais são 100% responsáveis pelas crianças durante o evento</p>
                            <a
                              href={kidsLocationInfo.mapUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="kids-map-link kids-map-link--little"
                            >
                              <MapPin size={16} aria-hidden="true" />
                              Ver no mapa do evento
                              <ExternalLink size={14} aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      ) : (
                        /* Trilhas de Palestrantes */
                        <>
                          {track.stageTitle && (
                            <div className="schedule-header">
                              <h3>{track.stageTitle}</h3>
                            </div>
                          )}
                          <div className="schedule-grid">
                            {track.speakers
                              .sort((a, b) => {
                                const timeA = a.talk.time.replace('H', ':');
                                const timeB = b.talk.time.replace('H', ':');
                                return timeA.localeCompare(timeB);
                              })
                              .map((speaker) => (
                              <div key={speaker.name} className="schedule-item">
                                <div className="schedule-time">
                                  <span className="speaker-name">{speaker.name.toUpperCase()}</span>
                                  <span className="time">{speaker.talk.time}</span>
                                </div>
                                <div className="schedule-content">
                                  <button
                                    type="button"
                                    className="speaker-avatar track-speaker-avatar-btn"
                                    onClick={() => openSpeakerDialog(speaker)}
                                    aria-label={`Ver detalhes de ${speaker.name}`}
                                  >
                                    <img
                                      src={speaker.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(speaker.name)}&size=80&background=4285f4&color=ffffff&bold=true&format=png`}
                                      style={{ objectPosition: speaker.imagePosition }}
                                      alt={speaker.name}
                                      onError={(e) => {
                                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(speaker.name)}&size=80&background=4285f4&color=ffffff&bold=true&format=png`
                                      }}
                                    />
                                  </button>
                                  <div className="talk-info">
                                    <h3>{speaker.talk.title || 'Palestra Principal'}</h3>
                                    {speaker.talk.duration && (
                                      <p className="talk-duration">Duração: {speaker.talk.duration}</p>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer da agenda */}
              <div className="agenda-footer">
                <div className="sponsor-logos">
                  <img src="/images/gdg-logo.png" alt="GDG SJC" className="sponsor-logo gdg"
                       onError={(e) => e.target.style.display = 'none'} />
                  <img src="/images/wtm-logo.png" alt="WTM SJC" className="sponsor-logo wtm"
                       onError={(e) => e.target.style.display = 'none'} />
                </div>
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <h3>Em breve</h3>
              <p>A programação detalhada com horários será divulgada em breve.</p>
            </div>
          )}
        </div>
      </section>

      {/* Palestrantes Section */}
      <section id="palestrantes" className="section palestrantes">
        <div className="container">
          <h2 className="section-title">Palestrantes</h2>
          {speakersData.speakers.length > 0 ? (
            <div className="speakers-grid">
              {speakersData.speakers.map((speaker) => (
              <div onClick={() => openSpeakerDialog(speaker)} key={speaker.id} className="speaker-card">
                <button
                  type="button"
                  className="speaker-image speaker-image-btn"
                  onClick={() => openSpeakerDialog(speaker)}
                  aria-label={`Ver detalhes de ${speaker.name}`}
                >
                  <img 
                    src={speaker.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(speaker.name)}&size=240&background=4285f4&color=ffffff&bold=true&format=png`} 
                    style={{ objectPosition: speaker.imagePosition }}
                    alt={speaker.name} 
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(speaker.name)}&size=240&background=4285f4&color=ffffff&bold=true&format=png`
                    }} 
                  />
                </button>
                {getSpeakerTracks(speaker).length > 0 && (
                  <div className="speaker-tracks">
                    {getSpeakerTracks(speaker).map((track) => (
                      <span key={track} className={`speaker-track-badge track-${track.toLowerCase()}`}>
                        {track === 'Workshop' ? 'Workshop' : `Trilha ${track}`}
                      </span>
                    ))}
                  </div>
                )}
                <h3>{speaker.name}</h3>
                {speaker.role && <p className="speaker-role">{speaker.role}</p>}
                {speaker.company && <p className="speaker-company">{speaker.company}</p>}
                <p className="speaker-bio">{speaker.bio}</p>
                {speaker.talk && speaker.talk.title && (
                  <details className="speaker-talk">
                    <summary className="speaker-talk-summary">
                      <span className="speaker-talk-title">{speaker.talk.title}</span>
                    </summary>
                    <div className="speaker-talk-content">
                      {speaker.talk.description ? (
                        <p className="speaker-bio">{speaker.talk.description}</p>
                      ) : (
                        <p className="speaker-bio">Mais detalhes da palestra em breve.</p>
                      )}
                      {speaker.talk.time && speaker.talk.duration && (
                        <p className="talk-time">{speaker.talk.time} - {speaker.talk.duration}</p>
                      )}
                    </div>
                  </details>
                )}
                <div className="speaker-social">
                  {speaker.social.twitter && <a href={speaker.social.twitter} target="_blank" rel="noopener noreferrer"><Twitter size={20} /></a>}
                  {speaker.social.linkedin && <a href={speaker.social.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={20} /></a>}
                  {speaker.social.github && <a href={speaker.social.github} target="_blank" rel="noopener noreferrer"><Github size={20} /></a>}
                  {speaker.social.instagram && <a href={speaker.social.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={20} /></a>}
                </div>
              </div>
            ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>Em breve</h3>
              <p>Os palestrantes serão anunciados em breve. Fique ligado!</p>
            </div>
          )}
        </div>
      </section>

    

      {/* Patrocinadores Section */}
      <section id="patrocinadores" className="section patrocinadores">
        <div className="container">
          <h2 className="section-title">Patrocinadores</h2>
          {(sponsorsData.sponsors.diamond?.length > 0 || sponsorsData.sponsors.gold?.length > 0 || sponsorsData.sponsors.silver?.length > 0 || sponsorsData.sponsors.support?.length > 0) ? (
            <>
              <div className="sponsors-tiers">
                {[
                  { key: 'diamond', title: 'Cota Parque Tecnológico', fallbackSize: '300x150', fallbackBg: 'b9f2ff' },
                  { key: 'gold', title: 'Cota Ponte Estaiada', fallbackSize: '250x125', fallbackBg: 'ffd700' },
                  { key: 'silver', title: 'Cota Exchange', fallbackSize: '200x100', fallbackBg: 'c0c0c0' },
                  { key: 'support', title: 'Apoio', fallbackSize: '200x100', fallbackBg: 'c0c0c0' }
                ].map(({ key, title, fallbackSize, fallbackBg }) => {
                  const tierSponsors = sponsorsData.sponsors?.[key] || []
                  if (tierSponsors.length === 0) return null
                  return (
                    <div key={key} className={`sponsor-tier sponsor-tier--${key}`}>
                      <h3 className="sponsor-tier-title">{title}</h3>
                      <div className={`sponsors-grid ${key}`}>
                        {tierSponsors.map((sponsor) => (
                          <a
                            key={sponsor.id ?? sponsor.name}
                            href={sponsor.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="sponsor-card-link"
                            aria-label={`Visitar site de ${sponsor.name}`}
                            title={sponsor.name}
                          >
                            <article className="sponsor-card">
                              <img
                                src={sponsor.logo}
                                alt={sponsor.name}
                                loading="lazy"
                                onError={(e) => {
                                  e.target.src = `https://via.placeholder.com/${fallbackSize}/${fallbackBg}/4285f4?text=${encodeURIComponent(sponsor.name)}`
                                }}
                              />
                            </article>
                          </a>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="become-sponsor">
                <h3>Seja um Patrocinador</h3>
                <p>Conecte sua marca com a comunidade de desenvolvedores mais vibrante da região.</p>
                <a href={`mailto:${organizersData.organizers.contact.sponsors}`} className="btn btn-secondary">
                  Saiba Como Patrocinar
                </a>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <h3>Em breve</h3>
              <p>Os patrocinadores serão anunciados em breve.</p>
            </div>
          )}
        </div>
      </section>

      {/* Patrocinador em Destaque - Brendi Section */}
      <section id="almoco-brendi" className="section brendi-sponsor">
        <div className="container">
          <h2 className="section-title">Almoço por conta da Brendi</h2>
          <div className="brendi-sponsor-wrapper">
            <article className="brendi-sponsor-card">
              <img
                src="images/sponsors/brendi hamburger.jpeg"
                alt="Almoço por conta da Brendi: 1 hambúrguer e batata frita para cada participante, totalmente grátis. @brendi.tech"
                width="1600"
                height="1143"
                loading="lazy"
              />
              <hgroup>
                <p className="brendi-sponsor-badge">Patrocinador Oficial • Cota Parque Tecnológico</p>
                <h3>1 hambúrguer + batata frita grátis para cada participante!</h3>
              </hgroup>
              <p className="brendi-sponsor-description">
                A Brendi está patrocinando o almoço do DevFest São José dos Campos 2026!
                Cada participante inscrito garante 1 hambúrguer + batata frita totalmente grátis durante o evento.
              </p>
              <footer className="brendi-sponsor-actions">
                <a
                  href="https://brendi.com.br/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <ExternalLink className="icon" />
                  Conhecer a Brendi
                </a>
                <a
                  href="https://www.instagram.com/brendi.tech/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <Instagram className="icon" />
                  @brendi.tech
                </a>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* Comunidades Parceiras Section */}
      <section id="comunidades" className="section comunidades">
        <div className="container">
          <h2 className="section-title">Comunidades Parceiras</h2>
          {communitiesData.partnerCommunities?.length > 0 ? (
            <div className="communities-grid">
              {communitiesData.partnerCommunities.map((community) => (
                <article key={community.id ?? community.name} className="community-card">
                  <div className={`community-logo-frame${community.darkLogo ? ' community-logo-frame--dark' : ''}`}>
                    <img
                      src={community.logo}
                      alt={community.name}
                      loading="lazy"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(community.name)}&size=160&background=fbbc04&color=4285f4&bold=true&format=png`
                      }}
                    />
                  </div>
                  <h3>{community.name}</h3>
                  {community.description && <p>{community.description}</p>}
                  {community.location && (
                    <div className="community-info">
                      <span className="location">{community.location}</span>
                    </div>
                  )}
                  <footer className="community-links">
                    {community.social?.website && (
                      <a href={community.social.website} target="_blank" rel="noopener noreferrer" aria-label={`Site de ${community.name}`}>
                        <ExternalLink size={20} />
                      </a>
                    )}
                    {community.social?.instagram && (
                      <a href={community.social.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram de ${community.name}`}>
                        <Instagram size={20} />
                      </a>
                    )}
                    {community.social?.linkedin && (
                      <a href={community.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn de ${community.name}`}>
                        <Linkedin size={20} />
                      </a>
                    )}
                  </footer>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>Em breve</h3>
              <p>As comunidades parceiras serão anunciadas em breve.</p>
            </div>
          )}
        </div>
      </section>

        {/* Call for Speakers Section */}
      <section id="call-for-speakers" className="section call-for-speakers" style={{ backgroundColor: 'var(--light-bg, #f8f9fa)' }}>
        <div className="container">
          <h2 className="section-title">Call for Speakers</h2>
          <div className="volunteers-content">
            <div className="volunteers-text">
              <h3>Tem conhecimento para compartilhar?</h3>
              <p>O DevFest SJC está em busca de palestrantes incríveis! Submeta sua palestra e venha compartilhar suas ideias com a comunidade de tecnologia da região.</p>
              <div className="volunteer-benefits">
                <div className="benefit">
                  <Mic className="icon" />
                  <span>Destaque na comunidade</span>
                </div>
                <div className="benefit">
                  <Users className="icon" />
                  <span>Networking e troca de ideias</span>
                </div>
                <div className="benefit">
                  <Award className="icon" />
                  <span>Acesso VIP e brindes exclusivos</span>
                </div>
              </div>
              <button type="button" className="btn" disabled>
                Submissões de palestras encerradas
              </button>
              <p className="form-closed-notice">
                As submissões para o Call for Speakers já foram encerradas. Agradecemos a todos que enviaram suas propostas!
              </p>
            </div>
            <div className="volunteers-image">
              <img 
                src="images/speaker.jpeg" 
                alt="Palestrante no palco" 
                style={{ borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Voluntários Section */}
      <section className="section voluntarios">
        <div className="container">
          <h2 className="section-title">Voluntários</h2>
          {volunteersData.volunteers.roles && volunteersData.volunteers.roles.length > 0 ? (
            <div className="volunteers-content">
            <div className="volunteers-text">
              <h3>{volunteersData.volunteers.info.title}</h3>
              <p>{volunteersData.volunteers.info.description}</p>
              <div className="volunteer-benefits">
                {volunteersData.volunteers.benefits.slice(0, 3).map((benefit, index) => (
                  <div key={index} className="benefit">
                    <Heart className="icon" />
                    <span>{benefit.title}</span>
                  </div>
                ))}
              </div>
              <button type="button" className="btn" disabled>
                Inscrições para voluntários encerradas
              </button>
              <p className="form-closed-notice">
                As inscrições para voluntários já foram encerradas. Obrigado pelo interesse em apoiar a comunidade!
              </p>
            </div>
            <div className="volunteers-image">
              <img 
                src="images/vo.jpeg" 
                alt="Voluntários" 
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop&crop=faces&auto=format&q=80'
                }} 
              />
            </div>
          </div>
          ) : (
            <div className="empty-state">
              <h3>Em breve</h3>
              <p>As informações sobre voluntários serão divulgadas em breve.</p>
            </div>
          )}
        </div>
      </section>

      {/* Local Section */}
      <section id="local" className="section local">
        <div className="container">
          <h2 className="section-title">Local do Evento</h2>
          <div className="venue-content">
            <div className="venue-info">
              <h3>PiT - Parque Tecnológico, São José dos Campos - SP</h3>
              <p className="venue-address">
                <MapPin className="icon" />
               Av Dr. Altino Bondesan, 500 - Eugênio de Melo, São José dos Campos - SP, 12247-016
              </p>
              <div className="venue-details">
                <div className="detail">
                  <Users className="icon" />
                  <span>Capacidade para 500+ pessoas</span>
                </div>
                <div className="detail">
                  <Calendar className="icon" />
                  <span>Auditórios modernos</span>
                </div>
                <div className="detail">
                  <MapPin className="icon" />
                  <span>Fácil acesso e estacionamento gratuito</span>
                </div>
              </div>
              <div className="venue-actions">
                <a href="https://maps.app.goo.gl/S3wQCMDDo93VcHyK6" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <MapPin className="icon" />
                  Ver no Maps
                </a>
                <a href="#ingressos" className="btn btn-secondary">Garantir Ingresso</a>
              </div>
            </div>
            <div className="venue-map">
            {/* <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.1716933331522!2d-45.79320709999999!3d-23.1639329!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cc4c4961eca80b%3A0xb5c1abfb834a72ab!2sInstitute%20of%20Science%20and%20Technology%20(ICT-UNIFESP)!5e0!3m2!1sen!2sbr!4v1759418037260!5m2!1sen!2sbr" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe> */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.4067360876925!2d-45.790250099999994!3d-23.155350699999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cc4c345d24cd69%3A0x3baf325177feb8a0!2sTechnology%20Park%20S%C3%A3o%20Jos%C3%A9%20dos%20Campos!5e0!3m2!1sen!2sbr!4v1762292115479!5m2!1sen!2sbr"
                width="100%"
                height="300"
                style={{border: 0, borderRadius: '12px'}}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Local do DevFest"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Organizadores Section */}
      <section className="section organizadores">
        <div className="container">
          <h2 className="section-title">Equipe Organizadora</h2>
          {organizersData.organizers.team.length > 0 ? (
            <div className="organizers-grid">
              {organizersData.organizers.team.map((organizer) => (
              <div key={organizer.id} className="organizer-card">
                <div className="organizer-image">
                  <img 
                    src={organizer.image} 
                    alt={organizer.name} 
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(organizer.name)}&size=200&background=34a853&color=ffffff&bold=true&format=png`
                    }} 
                  />
                </div>
                <h3>{organizer.name}</h3>
                <p className="organizer-role">{organizer.role}</p>
                <p className="organizer-title">{organizer.title}</p>
                <p className="organizer-bio">{organizer.bio}</p>
                <div className="organizer-social">
                  {organizer.social.instagram && <a href={organizer.social.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={20} /></a>}
                  {organizer.social.linkedin && <a href={organizer.social.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={20} /></a>}
                  {organizer.social.twitter && <a href={organizer.social.twitter} target="_blank" rel="noopener noreferrer"><Twitter size={20} /></a>}
                  {organizer.social.github && <a href={organizer.social.github} target="_blank" rel="noopener noreferrer"><Github size={20} /></a>}
                </div>
              </div>
            ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>Em breve</h3>
              <p>A equipe organizadora será apresentada em breve.</p>
            </div>
          )}
        </div>
      </section>

     

      {/* CTA Ingressos Section */}
      <section id="ingressos" className="section cta-ingressos">
        <div className="container">
          <div className="cta-content">
            <h2>Garanta Seu Ingresso Agora!</h2>
            <p>Não perca a oportunidade de participar do maior evento de tecnologia da região. Vagas limitadas!</p>
            <div className="ticket-info">
              <div className="ticket-price">
                {/* <span className="price">R$ 50,00</span> */}
                <span className="price-info">Inclui coffee breaks e kit do evento</span>
              </div>
            </div>
            <a href="https://www.sympla.com.br/evento/devfest-sao-jose-dos-campos-2026/3523450" className="btn btn-primary btn-large">
              <ExternalLink className="icon" />
              Compra ingresso
            </a>
            <p className="ticket-note">* Temos ingressos solidários para pessoas em situação de vulnerabilidade, entre contato pelas redes sociais ou email</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>DevFest São José dos Campos</h3>
              <p>Evento organizado pelo Google Developer Groups São José dos Campos</p>
              <div className="social-links">
                <a href={organizersData.organizers.social.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram size={24} />
                </a>
                <a href={organizersData.organizers.social.twitter} target="_blank" rel="noopener noreferrer">
                  <Twitter size={24} />
                </a>
                <a href={organizersData.organizers.social.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={24} />
                </a>
                <a href={organizersData.organizers.social.github} target="_blank" rel="noopener noreferrer">
                  <Github size={24} />
                </a>
              </div>
            </div>
            <div className="footer-section">
              <h4>Links Rápidos</h4>
              <ul>
                <li><a href="#app-evento">App do Evento</a></li>
                <li><a href="#trilhas">Trilhas</a></li>
                <li><a href="#palestrantes">Palestrantes</a></li>
                <li><a href="#agenda">Agenda</a></li>
                <li><a href="#local">Local</a></li>
                <li><a href="#ingressos">Ingressos</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contato</h4>
              <ul>
                <li>{organizersData.organizers.contact.general}</li>
                {/* <li>{organizersData.organizers.contact.sponsors}</li>
                <li>{organizersData.organizers.contact.volunteers}</li> */}
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 GDG São José dos Campos. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Speaker Detail Modal Dialog */}
      <dialog
        ref={speakerDialogRef}
        closedby="any"
        aria-labelledby="speaker-dialog-title"
        className="speaker-dialog"
      >
        {selectedSpeaker && (
          <div className="speaker-dialog-body">
            <form method="dialog" className="speaker-dialog-header">
              <button
                type="submit"
                className="speaker-dialog-close"
                aria-label="Fechar detalhes do palestrante"
                autoFocus
              >
                &times;
              </button>
            </form>
            <div className="speaker-image">
              <img
                src={selectedSpeaker.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedSpeaker.name)}&size=240&background=4285f4&color=ffffff&bold=true&format=png`}
                style={{ objectPosition: selectedSpeaker.imagePosition }}
                alt={selectedSpeaker.name}
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedSpeaker.name)}&size=240&background=4285f4&color=ffffff&bold=true&format=png`
                }}
              />
            </div>
            {getSpeakerTracks(selectedSpeaker).length > 0 && (
              <div className="speaker-tracks">
                {getSpeakerTracks(selectedSpeaker).map((track) => (
                  <span key={track} className={`speaker-track-badge track-${track.toLowerCase()}`}>
                    {track === 'Workshop' ? 'Workshop' : `Trilha ${track}`}
                  </span>
                ))}
              </div>
            )}
            <h2 id="speaker-dialog-title" className="speaker-dialog-name">{selectedSpeaker.name}</h2>
            {selectedSpeaker.role && <p className="speaker-role">{selectedSpeaker.role}</p>}
            {selectedSpeaker.company && <p className="speaker-company">{selectedSpeaker.company}</p>}
            <p className="speaker-dialog-bio">{selectedSpeaker.bio}</p>
            {selectedSpeaker.talk && selectedSpeaker.talk.title && (
              <div className="speaker-dialog-talk">
                <h3>{selectedSpeaker.talk.title}</h3>
                {selectedSpeaker.talk.description ? (
                  <p className="speaker-dialog-bio">{selectedSpeaker.talk.description}</p>
                ) : (
                  <p className="speaker-dialog-bio">Mais detalhes da palestra em breve.</p>
                )}
                {selectedSpeaker.talk.time && selectedSpeaker.talk.duration && (
                  <p className="talk-time">{selectedSpeaker.talk.time} - {selectedSpeaker.talk.duration}</p>
                )}
              </div>
            )}
            <div className="speaker-social">
              {selectedSpeaker.social?.twitter && <a href={selectedSpeaker.social.twitter} target="_blank" rel="noopener noreferrer"><Twitter size={22} /></a>}
              {selectedSpeaker.social?.linkedin && <a href={selectedSpeaker.social.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={22} /></a>}
              {selectedSpeaker.social?.github && <a href={selectedSpeaker.social.github} target="_blank" rel="noopener noreferrer"><Github size={22} /></a>}
              {selectedSpeaker.social?.instagram && <a href={selectedSpeaker.social.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={22} /></a>}
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}



export default App