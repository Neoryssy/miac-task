import { AuthStore } from "./authStore";

export class RootStore {
  authStore = new AuthStore(this);
}
