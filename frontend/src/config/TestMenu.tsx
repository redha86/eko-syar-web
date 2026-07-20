import { userMenu } from "@/config/menu";

export default function TestMenu() {
  return (
    <div className="space-y-3 p-8">
      {userMenu.map((menu) => (
        <div key={menu.path}>
          {menu.title}
        </div>
      ))}
    </div>
  );
}