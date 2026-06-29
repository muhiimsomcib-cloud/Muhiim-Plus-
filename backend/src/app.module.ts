import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CustomersModule } from './customers/customers.module';
import { PlatformsModule } from './platforms/platforms.module';
import { DepositsModule } from './agent/deposits/deposits.module';
import { WithdrawalsModule } from './agent/withdrawals/withdrawals.module';
import { ProjectsModule } from './construction/projects/projects.module';
import { WorkersModule } from './construction/workers/workers.module';
import { SuppliersModule } from './construction/suppliers/suppliers.module';
import { ReportsModule } from './reports/reports.module';
import { AuditLogsModule } from './audit-logs/audit-logs.module';
import { NotificationsModule } from './notifications/notifications.module';
import { SettingsModule } from './settings/settings.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UsersModule,
    CustomersModule,
    PlatformsModule,
    DepositsModule,
    WithdrawalsModule,
    ProjectsModule,
    WorkersModule,
    SuppliersModule,
    ReportsModule,
    AuditLogsModule,
    NotificationsModule,
    SettingsModule,
  ],
})
export class AppModule {}
