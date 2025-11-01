import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';
import { EnvironmentConfig } from './environment.config';

@Injectable()
export class FirebaseConfigService implements OnModuleInit {
  private app: admin.app.App;

  constructor(private configService: ConfigService<EnvironmentConfig>) {}

  onModuleInit() {
    // const firebaseConfig = this.configService.get('firebase', { infer: true });
    
    // if (!firebaseConfig) {
    //   throw new Error('Firebase configuration not found');
    // }
    
    // if (!this.app) {
    //   this.app = admin.initializeApp({
    //     credential: admin.credential.cert({
    //       projectId: firebaseConfig.projectId,
    //       privateKey: firebaseConfig.privateKey,
    //       clientEmail: firebaseConfig.clientEmail,
    //     }),
    //     projectId: firebaseConfig.projectId,
    //   });
    // }
  }

  getApp(): admin.app.App {
    return this.app;
  }

  getAuth(): admin.auth.Auth {
    return this.app.auth();
  }

  getFirestore(): admin.firestore.Firestore {
    return this.app.firestore();
  }
}
