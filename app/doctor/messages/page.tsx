export default function DoctorMessagesPage() {
  return (
    <section className="gh-doctor-page">
      <header className="gh-doctor-header">
        <div>
          <div className="gh-badge gh-badge--info">Messages</div>
          <h1>Inbox</h1>
        </div>
        <button
          type="button"
          className="gh-button gh-button--primary gh-button--md"
        >
          New message
        </button>
      </header>

      <div className="gh-message-layout">
        <aside className="gh-card gh-panel gh-message-list">
          <div className="gh-panel__header">
            <div>
              <span className="gh-panel__eyebrow">Recent</span>
              <h2>Conversations</h2>
            </div>
          </div>

          <div className="gh-message-thread">
            <div className="gh-message-item gh-message-item--active">
              <strong>Olivia Carter</strong>
              <span>Thanks for the follow-up plan.</span>
              <small>2 min ago</small>
            </div>
            <div className="gh-message-item">
              <strong>Marcus Chen</strong>
              <span>Lab results are ready.</span>
              <small>15 min ago</small>
            </div>
            <div className="gh-message-item">
              <strong>Aisha Patel</strong>
              <span>Schedule changed for tomorrow.</span>
              <small>1 hour ago</small>
            </div>
          </div>
        </aside>

        <article className="gh-card gh-panel gh-message-detail">
          <div className="gh-panel__header">
            <div>
              <span className="gh-panel__eyebrow">Conversation</span>
              <h2>Olivia Carter</h2>
            </div>
            <span className="gh-badge gh-badge--success">Active</span>
          </div>

          <div className="gh-message-bubble-list">
            <div className="gh-message-bubble gh-message-bubble--incoming">
              <p>Hi Dr. Rivera, I’ve started the new medication plan.</p>
            </div>
            <div className="gh-message-bubble gh-message-bubble--outgoing">
              <p>Perfect. Please check in again after one week.</p>
            </div>
            <div className="gh-message-bubble gh-message-bubble--incoming">
              <p>Thanks for the follow-up plan.</p>
            </div>
          </div>

          <div className="gh-message-compose">
            <input
              className="gh-input"
              placeholder="Type a message"
              aria-label="Type a message"
            />
            <button
              type="button"
              className="gh-button gh-button--primary gh-button--md"
            >
              Send
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
