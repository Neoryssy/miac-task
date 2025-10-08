import { makeAutoObservable, runInAction } from 'mobx';
import { RootStore } from './rootStore';
import api from '@/lib/axios';

type Color = {
  id: number;
  name: string;
  cost: number;
  createdAt: Date;
  updatedAt: Date;
  seller: number;
};

type CreateColor = {
  name: string;
  cost: number;
  seller: number;
}

export class ColorStore {
  colors: Color[] = [];
  selectedColor: Color | null = null;
  isLoading = true;

  constructor(private _rootStore: RootStore) {
    makeAutoObservable(this);
  }

  async createColor(color: CreateColor) {
    this.isLoading = true;

    try {
      const { data } = await api.post(
        `${process.env.NEXT_PUBLIC_BASE_API_URL}/colors/`,
        color
      );

      this.colors.push(data);
    } catch (error) {
      console.log(error);
    }

    runInAction(() => {
      this.isLoading = false;
    });
  }

  async deleteColor(id: number | string) {
    try {
      await api.delete(`${process.env.NEXT_PUBLIC_BASE_API_URL}/colors/${id}/`);
    } catch (error) {
      console.log(error);
    }

    const idx = this.colors.findIndex((c) => c.id == id);
    this.colors.splice(idx, 1);
  }

  async fetchColor(id: number | string) {
    this.isLoading = true;

    try {
      const { data } = await api.get(
        `${process.env.NEXT_PUBLIC_BASE_API_URL}/colors/${id}`
      );

      this.selectedColor = {
        ...data,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      };
    } catch (error) {
      console.log(error);
    }

    runInAction(() => {
      this.isLoading = false;
    });
  }

  async fetchColors() {
    this.isLoading = true;

    try {
      const { data } = await api.get(
        `${process.env.NEXT_PUBLIC_BASE_API_URL}/colors/`
      );

      runInAction(() => {
        this.colors = data.map((d: any) => ({
          ...d,
          createdAt: d.created_at,
          updatedAt: d.updated_at,
        }));
      });
    } catch (error) {
      console.log(error);
    }

    runInAction(() => {
      this.isLoading = false;
    });
  }

  setColorProp(prop: keyof Color, value: any) {
    if (this.selectedColor)
      this.selectedColor = { ...this.selectedColor, [prop]: value };
  }

  async saveColor() {
    if (!this.selectedColor) return;

    const data = {
      ...this.selectedColor,
      created_at: this.selectedColor.createdAt,
      updated_at: this.selectedColor.createdAt,
    };

    await api.put(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}/colors/${this.selectedColor.id}/`,
      data
    );
  }
}
