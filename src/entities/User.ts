import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ type: 'varchar', nullable: true })
    firstName: string | null

    @Column({ type: 'varchar', nullable: true })
    lastName: string | null

    @Column({ unique: true, type: 'varchar', nullable: true })
    email: string | null

    @Column({ type: 'varchar', nullable: true })
    password: string | null

    @Column({ type: 'varchar', nullable: true })
    role: string | null
}
