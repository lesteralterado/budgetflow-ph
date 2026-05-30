'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export default function SettingsForm() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="bill-due">Bill Due Reminders</Label>
            <Switch id="bill-due" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="budget-review">Budget Review Alerts</Label>
            <Switch id="budget-review" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="savings-progress">Savings Progress Updates</Label>
            <Switch id="savings-progress" defaultChecked />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Display</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Theme settings are available in the header toggle.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Export and import features coming soon.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}