# Firebase Global Usage Guide

## ✅ Firebase is Now Available Globally!

The `FirebaseConfigService` is now available in **any module** without needing to import anything extra.

## 🚀 How to Use in Any Module

### Example: Using Firebase in a New Module

```typescript
// src/your-module/your.service.ts
import { Injectable } from '@nestjs/common';
import { FirebaseConfigService } from '../config/firebase.config';

@Injectable()
export class YourService {
  constructor(private firebaseConfigService: FirebaseConfigService) {}

  async getUserData(uid: string) {
    // Access Firebase Auth
    const userRecord = await this.firebaseConfigService
      .getAuth()
      .getUser(uid);
    
    return userRecord;
  }

  async saveToFirestore(collection: string, data: any) {
    // Access Firestore
    const db = this.firebaseConfigService.getFirestore();
    const docRef = await db.collection(collection).add(data);
    return docRef.id;
  }

  async getFromFirestore(collection: string, docId: string) {
    // Access Firestore
    const db = this.firebaseConfigService.getFirestore();
    const doc = await db.collection(collection).doc(docId).get();
    return doc.data();
  }
}
```

### Example: Using Firebase in a Controller

```typescript
// src/your-module/your.controller.ts
import { Controller, Get, Param } from '@nestjs/common';
import { FirebaseConfigService } from '../config/firebase.config';

@Controller('your-module')
export class YourController {
  constructor(private firebaseConfigService: FirebaseConfigService) {}

  @Get('user/:uid')
  async getUser(@Param('uid') uid: string) {
    const auth = this.firebaseConfigService.getAuth();
    const user = await auth.getUser(uid);
    return user;
  }
}
```

## 📋 Available Methods

The `FirebaseConfigService` provides three main methods:

### 1. `getApp()`
Returns the Firebase Admin App instance.

```typescript
const app = this.firebaseConfigService.getApp();
```

### 2. `getAuth()`
Returns Firebase Authentication service.

```typescript
const auth = this.firebaseConfigService.getAuth();

// Example usage:
await auth.getUser(uid);
await auth.createUser({ email, password });
await auth.updateUser(uid, { displayName: 'John' });
await auth.deleteUser(uid);
await auth.verifyIdToken(token);
```

### 3. `getFirestore()`
Returns Firestore database service.

```typescript
const db = this.firebaseConfigService.getFirestore();

// Example usage:
await db.collection('users').doc(uid).set(data);
await db.collection('users').doc(uid).get();
await db.collection('users').where('email', '==', email).get();
```

## 🎯 Common Use Cases

### Verify Firebase ID Token
```typescript
async verifyToken(idToken: string) {
  const auth = this.firebaseConfigService.getAuth();
  const decodedToken = await auth.verifyIdToken(idToken);
  return decodedToken;
}
```

### Create User
```typescript
async createUser(email: string, password: string) {
  const auth = this.firebaseConfigService.getAuth();
  const userRecord = await auth.createUser({
    email,
    password,
    emailVerified: false,
  });
  return userRecord;
}
```

### Save Document to Firestore
```typescript
async saveDocument(collection: string, data: any) {
  const db = this.firebaseConfigService.getFirestore();
  const docRef = await db.collection(collection).add({
    ...data,
    createdAt: new Date(),
  });
  return docRef.id;
}
```

### Get Document from Firestore
```typescript
async getDocument(collection: string, docId: string) {
  const db = this.firebaseConfigService.getFirestore();
  const doc = await db.collection(collection).doc(docId).get();
  
  if (!doc.exists) {
    throw new NotFoundException('Document not found');
  }
  
  return doc.data();
}
```

## ✅ No Imports Needed!

Since `FirebaseModule` is marked as `@Global()`, you can inject `FirebaseConfigService` in **any module** without importing `FirebaseModule`.

Just inject it in your constructor:

```typescript
constructor(private firebaseConfigService: FirebaseConfigService) {}
```

That's it! No module imports needed! 🎉
