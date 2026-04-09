import { Link } from "react-router";
import { Home, AlertCircle } from "lucide-react";
import { Button } from "../components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-900 mb-2">404</h1>
        <p className="text-xl text-gray-600 mb-6">页面未找到</p>
        <p className="text-gray-500 mb-8">抱歉，您访问的页面不存在</p>
        <Button asChild>
          <Link to="/">
            <Home className="w-4 h-4 mr-2" />
            返回首页
          </Link>
        </Button>
      </div>
    </div>
  );
}
