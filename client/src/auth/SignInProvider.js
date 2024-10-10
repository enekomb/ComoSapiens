import {signInWithPopup, GithubAuthProvider} from "firebase/auth";
import {auth, db }                           from  '../db/Firebase';

const githubSignIn = async () =>
{
    const provider = new GithubAuthProvider();
    try 
    {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        await createUser(user);
    }
    catch (error) 
    {
        alert("Error during GitHub sign-in. Please try logging in with Google.");
    }
};


const googleSignIn = async () =>
    {
        const provider = new GoogleAuthProvider();
        try 
        {
            const result = await signInWithPopup(auth, provider);
            const user = result.user;
            await createUser(user);
        } 
        catch (error) 
        {
            alert("Error during Google sign-in. Please try logging in with GitHub.");
        }
    };

const createUser = async (user) => 
{
    if (!user)
        return;
    const userRef = doc(db, `users/${user.uid}`);
    try
    {
        await setDoc(userRef, {email: user.email, displayName: user.displayName,createdAt: new Date(),}, { merge: true });
    }
    catch (error)
    {
        return ;
    }
};

export default { user, githubSignIn, googleSignIn };