import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from './entities/user.entity.js';

const ADJECTIVES = [
  'Happy', 'Brave', 'Clever', 'Swift', 'Calm', 'Bold', 'Kind', 'Wise',
  'Fierce', 'Gentle', 'Mighty', 'Quick', 'Silly', 'Witty', 'Zany',
];

const ANIMALS = [
  'Panda', 'Tiger', 'Falcon', 'Otter', 'Lynx', 'Wolf', 'Eagle', 'Fox',
  'Bear', 'Hawk', 'Lion', 'Deer', 'Crane', 'Koala', 'Moose',
];

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateGuestName(): string {
  return `${randomElement(ADJECTIVES)}${randomElement(ANIMALS)}`;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async guestLogin(guestName?: string): Promise<{ token: string; user: { id: string; guestName: string } }> {
    const name = (guestName && guestName.trim()) ? guestName.trim() : generateGuestName();

    const user = this.userRepository.create({ guestName: name });
    await this.userRepository.save(user);

    const payload = { sub: user.id, guestName: user.guestName };
    const token = this.jwtService.sign(payload);

    return {
      token,
      user: {
        id: user.id,
        guestName: user.guestName,
      },
    };
  }
}
