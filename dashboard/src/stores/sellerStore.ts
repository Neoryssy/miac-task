import { makeAutoObservable, runInAction } from 'mobx';
import { RootStore } from './rootStore';
import api from '@/lib/axios';

type Seller = {
  id: number;
  name: string;
  createdAt: Date;
  updatedAt: Date;
};

type CreateSeller = {
  name: string;
}

export class SellerStore {
  sellers: Seller[] = [];
  selectedSeller: Seller | null = null;
  isLoading = true;

  constructor(private _rootStore: RootStore) {
    makeAutoObservable(this);
  }

  async createSeller(seller: CreateSeller) {
    this.isLoading = true;

    try {
      const { data } = await api.post(
        `${process.env.NEXT_PUBLIC_BASE_API_URL}/sellers/`,
        seller
      );

      this.sellers.push(data);
    } catch (error) {
      console.log(error);
    }

    runInAction(() => {
      this.isLoading = false;
    });
  }

  async deleteSeller(id: number | string) {
    try {
      await api.delete(`${process.env.NEXT_PUBLIC_BASE_API_URL}/sellers/${id}/`);
    } catch (error) {
      console.log(error);
    }

    const idx = this.sellers.findIndex((c) => c.id == id);
    this.sellers.splice(idx, 1);
  }

  async fetchSeller(id: number | string) {
    this.isLoading = true;

    try {
      const { data } = await api.get(
        `${process.env.NEXT_PUBLIC_BASE_API_URL}/sellers/${id}`
      );

      this.selectedSeller = {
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

  async fetchSellers() {
    this.isLoading = true;

    try {
      const { data } = await api.get(
        `${process.env.NEXT_PUBLIC_BASE_API_URL}/sellers/`
      );

      runInAction(() => {
        this.sellers = data.map((d: any) => ({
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

  setSellerProp(prop: keyof Seller, value: any) {
    if (this.selectedSeller)
      this.selectedSeller = { ...this.selectedSeller, [prop]: value };
  }

  async saveSeller() {
    if (!this.selectedSeller) return;

    const data = {
      ...this.selectedSeller,
      created_at: this.selectedSeller.createdAt,
      updated_at: this.selectedSeller.createdAt,
    };

    await api.put(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}/sellers/${this.selectedSeller.id}/`,
      data
    );
  }
}
