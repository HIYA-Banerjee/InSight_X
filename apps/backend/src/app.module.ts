import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ThrottlerModule } from "@nestjs/throttler";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ["../../.env", ".env"],
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60_000,
        limit: 100,
      },
    ]),
    // Phase 2: AuthModule
    // Phase 3: DashboardModule
    // Phase 4: ConnectorsModule
    // Phase 5: AiQueryModule
    // Phase 6: ForecastingModule
    // Phase 7: AnomalyModule
    // Phase 8: ReportsModule
  ],
})
export class AppModule {}
