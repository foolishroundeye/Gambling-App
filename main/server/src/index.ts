import express from 'express';
import cors from 'cors';
import admin from 'firebase-admin';

// Initialize Firebase Admin SDK
// IMPORTANT: Set up a service account and provide the credentials.
// See https://firebase.google.com/docs/admin/setup
// You can set the GOOGLE_APPLICATION_CREDENTIALS environment variable.
try {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
    databaseURL: 'https://<YOUR_DATABASE_URL>.firebaseio.com' // TODO: Replace with your database URL
  });
  console.log('Firebase Admin SDK initialized successfully.');
} catch (error: any) {
  console.error('Error initializing Firebase Admin SDK:', error.message);
  process.exit(1);
}

const db = admin.firestore();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Middleware to verify Firebase ID token
const authenticate = async (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const idToken = req.headers.authorization?.split('Bearer ')[1];
  if (!idToken) {
    return res.status(401).send('Unauthorized: No token provided');
  }

  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    (req as any).user = decodedToken;
    next();
  } catch (error) {
    console.error('Error verifying token:', error);
    res.status(401).send('Unauthorized: Invalid token');
  }
};


app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

// Initialize user balance
app.post('/api/user/init', authenticate, async (req, res) => {
    const { uid } = (req as any).user;
    const userRef = db.collection('users').doc(uid);

    try {
      const doc = await userRef.get();
      if (!doc.exists) {
        await userRef.set({ balance: 1000 }); // Starting balance
        res.status(201).send({ message: 'User initialized with starting balance.' });
      } else {
        res.status(200).send({ message: 'User already initialized.' });
      }
    } catch (error) {
      console.error('Error initializing user:', error);
      res.status(500).send('Internal Server Error');
    }
  });


// Get user balance
app.get('/api/balance', authenticate, async (req, res) => {
  const { uid } = (req as any).user;
  const userRef = db.collection('users').doc(uid);

  try {
    const doc = await userRef.get();
    if (!doc.exists) {
      return res.status(404).send('User not found');
    }
    res.status(200).send({ balance: doc.data()?.balance });
  } catch (error) {
    console.error('Error getting balance:', error);
    res.status(500).send('Internal Server Error');
  }
});

// Update user balance
app.post('/api/balance', authenticate, async (req, res) => {
  const { uid } = (req as any).user;
  const { change } = req.body; // change can be positive or negative

  if (typeof change !== 'number') {
    return res.status(400).send('Invalid balance change amount');
  }

  const userRef = db.collection('users').doc(uid);

  try {
    await db.runTransaction(async (transaction) => {
      const doc = await transaction.get(userRef);
      if (!doc.exists) {
        throw new Error('User not found');
      }
      const newBalance = doc.data()!.balance + change;
      if (newBalance < 0) {
        throw new Error('Insufficient balance');
      }
      transaction.update(userRef, { balance: newBalance });
    });
    res.status(200).send({ message: 'Balance updated successfully' });
  } catch (error: any) {
    console.error('Error updating balance:', error);
    if (error.message === 'Insufficient balance') {
      return res.status(400).send(error.message);
    }
    res.status(500).send('Internal Server Error');
  }
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
