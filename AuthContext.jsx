import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import {
  doc,
  setDoc,
  getDoc
} from "firebase/firestore";

import {
  auth,
  db
} from "../firebase/firebase";


const AuthContext = createContext();


export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);


  // =================================
  // CHECK LOGIN STATE
  // =================================

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(
        auth,
        async (firebaseUser) => {

          if (firebaseUser) {

            try {

              const userRef = doc(
                db,
                "users",
                firebaseUser.uid
              );

              const userSnap =
                await getDoc(userRef);


              if (userSnap.exists()) {

                setUser({
                  uid: firebaseUser.uid,
                  ...userSnap.data()
                });

              } else {

                setUser({
                  uid: firebaseUser.uid,
                  email: firebaseUser.email
                });

              }

            } catch (error) {

              console.error(
                "Error loading user:",
                error
              );

              setUser({
                uid: firebaseUser.uid,
                email: firebaseUser.email
              });

            }

          } else {

            setUser(null);

          }

          setLoading(false);

        }
      );


    return unsubscribe;

  }, []);


  // =================================
  // REGISTER
  // =================================

  const register = async (
    name,
    email,
    password
  ) => {

    try {

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );


      const firebaseUser =
        userCredential.user;


      await setDoc(
        doc(
          db,
          "users",
          firebaseUser.uid
        ),
        {

          uid: firebaseUser.uid,

          name: name,

          email: email,

          role: "customer",

          createdAt: new Date()

        }
      );


      return {
        success: true
      };


    } catch (error) {

      console.error(error);

      return {

        success: false,

        message: error.message

      };

    }

  };


  // =================================
  // LOGIN
  // =================================

  const login = async (
    email,
    password
  ) => {

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );


      return {
        success: true
      };


    } catch (error) {

      console.error(error);


      return {

        success: false,

        message: getFirebaseErrorMessage(
          error.code
        )

      };

    }

  };


  // =================================
  // LOGOUT
  // =================================

  const logout = async () => {

    try {

      await signOut(auth);

      setUser(null);

      return {
        success: true
      };

    } catch (error) {

      console.error(error);

      return {

        success: false,

        message: error.message

      };

    }

  };


  return (

    <AuthContext.Provider
      value={{

        user,

        loading,

        register,

        login,

        logout

      }}
    >

      {children}

    </AuthContext.Provider>

  );

}


// =================================
// FIREBASE ERROR MESSAGE
// =================================

function getFirebaseErrorMessage(code) {

  switch (code) {

    case "auth/invalid-credential":
      return "Email or password is incorrect.";

    case "auth/user-not-found":
      return "User does not exist.";

    case "auth/wrong-password":
      return "Incorrect password.";

    case "auth/invalid-email":
      return "Invalid email address.";

    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";

    case "auth/network-request-failed":
      return "Network error. Please check your internet.";

    default:
      return "Login failed. Please try again.";

  }

}


// =================================
// useAuth
// =================================

export function useAuth() {

  return useContext(AuthContext);

}