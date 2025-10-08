import { makeAutoObservable, runInAction } from 'mobx';
import axios from 'axios';
import { jwtDecode, JwtPayload } from 'jwt-decode';
import { RootStore } from './rootStore';

export type JWTDecoded = JwtPayload & {
  exp: number;
  userId: string;
};

export class AuthStore {
  private _rootStore: RootStore;
  token: string | null = null;
  isLoading = true;
  private _isRefreshing = false;
  private _refreshPromise: Promise<void> | null = null;

  constructor(rootStore: RootStore) {
    makeAutoObservable(this);
    this._rootStore = rootStore;
  }

  async initialize() {
    if (typeof window === 'undefined') return;

    if (!this.token || this.isTokenExpired()) {
      await this.refreshToken();
    }
  }

  isTokenExpired() {
    if (!this.token) return true;

    const decoded = jwtDecode<JWTDecoded>(this.token);
    const exp = decoded.exp * 1000;

    return Date.now() > exp;
  }

  async login(email: string, password: string) {
    this.isLoading = true;

    try {
      const body = {
        email,
        password,
      };

      const { data } = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_API_URL}/auth/login`,
        body,
        { withCredentials: true }
      );

      runInAction(() => {
        this.token = data.accessToken;
      });
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  async logout() {
    this.isLoading = true;

    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_API_URL}/auth/logout`,
        null,
        { withCredentials: true }
      );
      runInAction(() => {
        this.token = null;
      });
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  async register(email: string, password: string) {
    this.isLoading = true;

    try {
      const body = {
        email,
        password,
      };

      const { data } = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_API_URL}/auth/register`,
        body,
        { withCredentials: true }
      );

      runInAction(() => {
        this.token = data.accessToken;
      });
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  private async _refreshToken() {
    try {
      const { data } = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_API_URL}/auth/refresh`,
        null,
        { withCredentials: true }
      );

      runInAction(() => {
        this.token = data.accessToken;
      });
    } catch (error) {}
  }

  async refreshToken() {
    if (this._isRefreshing) {
      return this._refreshPromise;
    }

    this.isLoading = true;
    this._isRefreshing = true;
    this._refreshPromise = this._refreshToken();

    try {
      await this._refreshPromise;
    } finally {
      runInAction(() => {
        this.isLoading = false;
        this._isRefreshing = false;
        this._refreshPromise = null;
      });
    }
  }
}
