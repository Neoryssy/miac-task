import { AuthStore } from "./authStore";
import { ColorStore } from "./colorStore";
import { SellerStore } from "./sellerStore";

export class RootStore {
  authStore = new AuthStore(this);
  colorStore = new ColorStore(this);
  sellerStore = new SellerStore(this);
}
