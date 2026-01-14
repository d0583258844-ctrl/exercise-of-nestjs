import { Table, Column, DataType, Model } from 'sequelize-typescript';
import { enumtask } from 'src/enum/objectenum';

@Table
export class Task extends Model {
  @Column({ type: DataType.STRING, allowNull: false })
  title: string;

  @Column({ type: DataType.STRING, allowNull: true })
  description: string;

  @Column({
    type: DataType.ENUM(...Object.values(enumtask)),
    defaultValue: enumtask.open,
  })
  status: string;
}
