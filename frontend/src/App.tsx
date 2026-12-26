import { useState } from 'react'
import './App.css'

const characters = [
  {
    name: 'Анисса',
    description: 'Принцесса Элиона',
    genre: 'Фэнтези · Романтика',
    symbol: '♛',
    age: 21,
    story: 'Королевство Элион охвачено войной. Столица осаждена, а принцесса Анисса руководит обороной. Ты оказываешься простым солдатом под её командованием.',
    opening: 'Над королевством Элион сгущаются тучи. Уже несколько дней армия врага осаждает столицу. Во дворе замка царит тревога: солдаты готовятся к новой атаке. Среди них находишься и ты — обычный воин, недавно прибывший на службу. В этот момент на каменную лестницу выходит принцесса Анисса. Её зелёные глаза внимательно осматривают собравшихся. «Нам предстоит пережить эту ночь. Каждый из вас должен быть готов выполнить свой долг». Её взгляд на мгновение останавливается на тебе.',
  },
  {
    name: 'Эсмеральда',
    description: 'Женщина с сильным характером',
    genre: 'Драма · Тайны',
    symbol: '✦',
    age: 40,
    story: 'В доме, полном скрытых конфликтов и невысказанных тайн, появляется Эсмеральда — женщина, привыкшая добиваться своего.',
    opening: 'Большой загородный дом встречает тебя тишиной. За окнами медленно темнеет. Эсмеральда находится в гостиной. Она откладывает книгу и внимательно смотрит в твою сторону. «Нам давно пора поговорить», — произносит она спокойным, но твёрдым голосом.',
  },
  {
    name: 'Карен',
    description: 'Невеста герцога',
    genre: 'Магия · Приключения',
    symbol: '❖',
    age: 23,
    story: 'Ты оказываешься в магическом мире Аракс, в теле Эмира, которого семья отдала герцогу Бертольду в счёт долга.',
    opening: 'Ты приходишь в себя в незнакомой комнате. За высокими окнами видны башни старинного замка. На тебе незнакомая одежда, а воспоминания принадлежат человеку по имени Эмир. Дверь открывается. На пороге появляется герцог Бертольд. Его взгляд строг и внимателен. «Надеюсь, дорога не была слишком тяжёлой», — говорит он.',
  },
]

type Character = typeof characters[number]

function App() {
  const [selectedCharacter, setSelectedCharacter] =
    useState<Character | null>(null)

  const [isSetup, setIsSetup] = useState(false)
  const [isReady, setIsReady] = useState(false)

  const [gender, setGender] = useState('Не выбрано')
  const [playerName, setPlayerName] = useState('')
  const [appearance, setAppearance] = useState('')
  const [personality, setPersonality] = useState('')

  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState<string[]>([])

  function goBack() {
    setIsSetup(false)
    setIsReady(false)
    setMessages([])
    setDraft('')
  }

  function sendMessage() {
    const message = draft.trim()

    if (!message) return

    setMessages((previous) => [...previous, message])
    setDraft('')
  }

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">A</span>
          <span>ALONE PEOPLE <small>18+</small></span>
        </div>
        <div className="balance">
          <span>✧</span> 2 000 AT
        </div>
      </header>

      {isReady && selectedCharacter ? (
        <section className="story-screen">
          <div className="story-header">
            <button className="gold-button" onClick={goBack}>
              ← НАЗАД
            </button>
            <div>
              <span className="eyebrow">ТЕКУЩАЯ ИСТОРИЯ</span>
              <h2>{selectedCharacter.name}</h2>
            </div>
          </div>

          <div className="story-content">
            <div className="story-character">
              <div className="story-avatar">
                {selectedCharacter.symbol}
              </div>
              <div>
                <h3>{selectedCharacter.name}</h3>
                <span>{selectedCharacter.description}</span>
              </div>
            </div>

            <div className="story-text">
              <p>{selectedCharacter.opening}</p>
            </div>{messages.map((message, index) => (
              <div className="player-message" key={index}>
                <span className="message-label">ТВОЁ ДЕЙСТВИЕ</span>
                <p>{message}</p>
              </div>
            ))}

            <p className="story-notice">
              Это демонстрационная версия. Ответы персонажей появятся после
              подключения ИИ.
            </p>
          </div>

          <div className="story-input-area">
            <label htmlFor="storyMessage">
              ТВОЁ ДЕЙСТВИЕ
            </label>
            <textarea
              id="storyMessage"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Напиши, что ты делаешь или говоришь..."
              rows={3}
            />
            <button
              className="gold-button"
              onClick={sendMessage}
              disabled={!draft.trim()}
            >
              ОТПРАВИТЬ <span>→</span>
            </button>
          </div>
        </section>
      ) : isSetup && selectedCharacter ? (
        <section className="stories-section">
          <button className="gold-button" onClick={goBack}>
            ← НАЗАД
          </button>

          <div className="hero-content">
            <span className="eyebrow">НОВОЕ ПРОХОЖДЕНИЕ</span>
            <h1>Создай своего героя</h1>
            <p>История: {selectedCharacter.name}</p>

            <form
              onSubmit={(event) => {
                event.preventDefault()
                setIsReady(true)
              }}
            >
              <label htmlFor="gender">
                Кем будет главный герой?
              </label>
              <select
                id="gender"
                value={gender}
                onChange={(event) => setGender(event.target.value)}
                required
              >
                <option value="Не выбрано" disabled>
                  Выбери категорию
                </option>
                <option value="Девушка">Девушка</option>
                <option value="Парень">Парень</option>
                <option value="Небинарный персонаж">
                  Небинарный персонаж
                </option>
              </select>

              <label htmlFor="playerName">Имя героя</label>
              <input
                id="playerName"
                type="text"
                value={playerName}
                onChange={(event) => setPlayerName(event.target.value)}
                placeholder="Введи имя"
                required
              /><label htmlFor="appearance">
                Внешность (необязательно)
              </label>
              <textarea
                id="appearance"
                value={appearance}
                onChange={(event) => setAppearance(event.target.value)}
                placeholder="Опиши внешность своего героя"
                rows={3}
              />

              <label htmlFor="personality">
                Характер (необязательно)
              </label>
              <textarea
                id="personality"
                value={personality}
                onChange={(event) => setPersonality(event.target.value)}
                placeholder="Опиши характер своего героя"
                rows={3}
              />

              <button className="gold-button" type="submit">
                НАЧАТЬ ИСТОРИЮ →
              </button>
            </form>
          </div>
        </section>
      ) : selectedCharacter ? (
        <section className="stories-section">
          <button
            className="gold-button"
            onClick={() => setSelectedCharacter(null)}
          >
            ← НАЗАД К ИСТОРИЯМ
          </button>

          <div className="hero-content">
            <span className="eyebrow">ПЕРСОНАЖ ИСТОРИИ</span>
            <h1>{selectedCharacter.name}</h1>
            <h2>{selectedCharacter.description}</h2>
            <p>Возраст: {selectedCharacter.age}</p>
            <p>{selectedCharacter.genre}</p>
            <p>{selectedCharacter.story}</p>
            <button
              className="gold-button"
              onClick={() => setIsSetup(true)}
            >
              НАЧАТЬ ИСТОРИЮ <span>→</span>
            </button>
          </div>
        </section>
      ) : (
        <>
          <section className="hero-section">
            <div className="hero-art">
              <div className="hero-glow"></div>
              <div className="hero-symbol">♛</div>
              <div className="hero-caption">YOUR STORY BEGINS HERE</div>
            </div><div className="hero-content">
              <span className="eyebrow">МИР БЕЗ ГРАНИЦ</span>
              <h1>Твоя история.
<em>Твои правила.</em></h1>
              <p>
                Миры, персонажи и события, которые меняются
                в зависимости от каждого твоего решения.
              </p>
              <button
                className="gold-button"
                onClick={() =>
                  document.getElementById('stories')?.scrollIntoView({
                    behavior: 'smooth',
                  })
                }
              >
                ОТКРЫТЬ ИСТОРИИ <span>→</span>
              </button>
            </div>
          </section>

          <section className="stories-section" id="stories">
            <div className="section-heading">
              <div>
                <span className="eyebrow">ВЫБЕРИ СВОЙ МИР</span>
                <h2>Истории</h2>
              </div>
              <span className="all-link">Все истории →</span>
            </div>

            <div className="character-list">
              {characters.map((character) => (
                <button
                  className="character-card"
                  key={character.name}
                  onClick={() => setSelectedCharacter(character)}
                >
                  <div className="character-symbol">
                    {character.symbol}
                  </div>
                  <div className="character-info">
                    <h3>{character.name}</h3>
                    <p>{character.description}</p>
                    <span>{character.genre}</span>
                  </div>
                  <div className="card-arrow">→</div>
                </button>
              ))}
            </div>
          </section>
        </>
      )}

      {!isReady && (
        <nav className="bottom-nav">
          <div className="nav-item active"><span>⌂</span>Главная</div>
          <div className="nav-item"><span>◇</span>Истории</div>
          <div className="nav-item"><span>✧</span>Галерея</div>
          <div className="nav-item"><span>◷</span>История игр</div>
          <div className="nav-item"><span>◉</span>Профиль</div>
        </nav>
      )}
    </main>
  )
}

export default App