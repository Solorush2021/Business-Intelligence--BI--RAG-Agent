import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
    return (
        <div className="flex flex-col h-screen">
            <Header title="Settings" />
            <main className="flex-1 p-4 md:p-6 overflow-auto">
                <div className="max-w-2xl mx-auto space-y-8">
                     <Card>
                        <CardHeader>
                            <CardTitle>Database Connection</CardTitle>
                            <CardDescription>
                                Enter your SQL database connection details. These are stored securely.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="db-host">Host</Label>
                                <Input id="db-host" placeholder="your-database.host.com" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="db-user">User</Label>
                                <Input id="db-user" placeholder="username" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="db-password">Password</Label>
                                <Input id="db-password" type="password" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="db-name">Database Name</Label>
                                <Input id="db-name" placeholder="my_database" />
                            </div>
                            <Button>Save Connection</Button>
                        </CardContent>
                    </Card>

                     <Card>
                        <CardHeader>
                            <CardTitle>Vector DB (Pinecone)</CardTitle>
                            <CardDescription>
                                Enter your Pinecone API key for hybrid retrieval.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="pinecone-key">API Key</Label>
                                <Input id="pinecone-key" type="password" />
                            </div>
                            <Button>Save API Key</Button>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    )
}
