import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { Lock, Mail, Phone, Calendar, Download, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Subscriber {
  type: string;
  value: string;
  timestamp: string;
}

export function AdminPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (username === "coopern" && password === "20Zurich17?") {
      setIsAuthenticated(true);
      // Load subscribers from localStorage
      const storedSubscribers = JSON.parse(
        localStorage.getItem("necs-subscribers") || "[]"
      );
      setSubscribers(storedSubscribers);
      toast.success("Successfully logged in");
    } else {
      toast.error("Invalid credentials");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername("");
    setPassword("");
    setSubscribers([]);
    setIsOpen(false);
  };

  const handleExport = () => {
    const csv = [
      ["Type", "Contact", "Date Added"],
      ...subscribers.map((sub) => [
        sub.type,
        sub.value,
        new Date(sub.timestamp).toLocaleString(),
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `necs-subscribers-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success("Subscriber list exported");
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="py-6 px-4 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto flex justify-center">
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="text-slate-600 hover:text-slate-400 text-xs"
            >
              <Lock className="w-3 h-3 mr-1" />
              Admin
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-4xl max-h-[80vh] overflow-hidden flex flex-col">
            {!isAuthenticated ? (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                    Admin Login
                  </DialogTitle>
                  <DialogDescription className="text-slate-400">
                    Enter your credentials to access the admin panel
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleLogin} className="space-y-4 mt-4">
                  <div>
                    <Label htmlFor="username" className="text-slate-300">
                      Username
                    </Label>
                    <Input
                      id="username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="bg-slate-950 border-slate-700 text-white mt-1"
                      placeholder="Enter username"
                    />
                  </div>
                  <div>
                    <Label htmlFor="password" className="text-slate-300">
                      Password
                    </Label>
                    <div className="relative mt-1">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-slate-950 border-slate-700 text-white pr-10"
                        placeholder="Enter password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500"
                  >
                    Login
                  </Button>
                </form>
              </>
            ) : (
              <>
                <DialogHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <DialogTitle className="text-2xl bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                        Subscriber Management
                      </DialogTitle>
                      <DialogDescription className="text-slate-400">
                        Total subscribers: {subscribers.length}
                      </DialogDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleExport}
                        variant="outline"
                        size="sm"
                        className="border-slate-700 hover:border-cyan-500 hover:text-cyan-400"
                        disabled={subscribers.length === 0}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Export CSV
                      </Button>
                      <Button
                        onClick={handleLogout}
                        variant="outline"
                        size="sm"
                        className="border-slate-700 hover:border-red-500 hover:text-red-400"
                      >
                        Logout
                      </Button>
                    </div>
                  </div>
                </DialogHeader>
                <div className="flex-1 overflow-auto mt-4">
                  {/* Subscribers Section */}
                  {subscribers.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-slate-500">
                      <Mail className="w-12 h-12 mb-4 opacity-50" />
                      <p>No subscribers yet</p>
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow className="border-slate-800 hover:bg-slate-800/50">
                          <TableHead className="text-slate-300">Type</TableHead>
                          <TableHead className="text-slate-300">Contact</TableHead>
                          <TableHead className="text-slate-300">Date Added</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {subscribers.map((subscriber, index) => (
                          <TableRow
                            key={index}
                            className="border-slate-800 hover:bg-slate-800/50"
                          >
                            <TableCell>
                              <Badge
                                variant="outline"
                                className={
                                  subscriber.type === "email"
                                    ? "border-cyan-500/50 text-cyan-400 bg-cyan-500/10"
                                    : "border-purple-500/50 text-purple-400 bg-purple-500/10"
                                }
                              >
                                {subscriber.type === "email" ? (
                                  <Mail className="w-3 h-3 mr-1" />
                                ) : (
                                  <Phone className="w-3 h-3 mr-1" />
                                )}
                                {subscriber.type}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-slate-300 font-mono text-sm">
                              {subscriber.value}
                            </TableCell>
                            <TableCell className="text-slate-400 text-sm">
                              <div className="flex items-center gap-2">
                                <Calendar className="w-3 h-3" />
                                {formatDate(subscriber.timestamp)}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}