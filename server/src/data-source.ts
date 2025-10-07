import { DataSource } from 'typeorm';
import { User } from './users/user.entity';

// TODO: Для prod использовать миграции и synchronize: false
export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'db', // имя контейнера из docker-compose
  port: 5432,
  username: 'postgres',
  password: 'postgres',
  database: 'social',
  entities: [User, 'dist/**/*.entity{.ts,.js}'],
  synchronize: true, // только для dev
});
