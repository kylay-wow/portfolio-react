import useFetch from '../hooks/useFetch'

function About() {
    const { data, loading, error } = useFetch(
    'https://api.github.com/users/kylay-wow'
    )
    return (
        <>
            {/* ABOUT */}
            <section className="abt-me" id="abt-me">

                <div className="section-heading">
                    <span className="section-number">01 — ABOUT</span>
                    <h2>
                        THE<br />
                        <span className="outline-text">WHY.</span>
                    </h2>
                </div>

                <div className="about-content">
                    <p className="about-lead">
                        Curiosity is what first drew me to cybersecurity.
                    </p>

                    <p>
                        I enjoy digging into how systems work, finding where
                        they can be improved, and learning how to better
                        protect them from potential threats. As a Cybersecurity
                        and Digital Forensics student, I'm constantly building
                        my skills through hands-on learning and exploring new
                        ideas because there's always something new to discover
                        in this field.
                    </p>

                    <span className="about-mark">
                        THINK / EXPLORE / BUILD
                    </span>
                </div>

            </section>

            {/* GITHUB PROFILE */}
            <section className="github-profile">
                <span className="section-number">02 — GITHUB PROFILE</span>

                {loading && <p>Loading GitHub profile...</p>}

                {error && <p>{error}</p>}

                {data && (
                    <div>
                        <img
                            src={data.avatar_url}
                            alt="GitHub avatar"
                            width="120"
                        />

                        <h3>{data.name || data.login}</h3>
                        <p>{data.bio || 'No bio available.'}</p>
                        <p>Followers: {data.followers}</p>
                    </div>
                )}
            </section>

            {/* SKILLS */}
            <section className="skills" id="skills">

                <div className="section-title-row">
                    <div>
                        <span className="section-number">03 — CAPABILITIES</span>
                        <h2>
                            WHAT I <span className="lime-text">BRING.</span>
                        </h2>
                    </div>

                    <span className="side-note">
                        CURRENTLY LEARNING & BUILDING
                    </span>
                </div>

                <div className="skills-container">

                    <div className="skills-category">
                        <div className="skill-heading">
                            <span>01</span>
                            <h3>TECHNICAL</h3>
                        </div>

                        <ul>
                            <li>Python</li>
                            <li>HTML5</li>
                            <li>CSS</li>
                            <li>JavaScript</li>
                            <li>SQLite3</li>
                            <li>MongoDB</li>
                        </ul>
                    </div>

                    <div className="skills-category">
                        <div className="skill-heading">
                            <span>02</span>
                            <h3>PERSONAL</h3>
                        </div>

                        <ul>
                            <li>Communication</li>
                            <li>Teamwork</li>
                            <li>Problem-solving</li>
                            <li>Critical thinking</li>
                        </ul>
                    </div>

                </div>
            </section>
        </>
    )
}

export default About
