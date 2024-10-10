import { db }                           from '../db/Firebase';
import { googleSignIn, githubSignIn }   from './SignInProvider'; 

const SignIn = () => 
{
    return (
    <div className="login-page">
        <div className="login-container">
            <div className="login-buttons">
                <button type="button" className="login-with-google-btn" onClick={googleSignIn}>
                    Sign in with Google
                </button>
                <button type="button" className="github-button" onClick={githubSignIn}>
                    Sign in with Github
                </button>
            </div>
        </div>
    </div>
    );
};

export default {SignIn}