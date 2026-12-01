
import { Link } from 'react-router-dom'
import '../404.css'

function NotFound() {
    return (
        <div id="notfound">
            <div className="notfound">
                <div>
                    <div className="notfound-404">
                        <h1>!</h1>
                    </div>

                    <h2>
                        Oops<br />
                        Error
                    </h2>
                </div>

                <p>
                    The page you are looking for might have been removed,
                    had its name changed or is temporarily unavailable.
                </p>

                <Link to="/" className="btn btn-orange">
                    Return to Home
                </Link>
            </div>
        </div>
    )
}

export default NotFound
