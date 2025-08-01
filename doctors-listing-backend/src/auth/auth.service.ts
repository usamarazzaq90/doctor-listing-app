import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from 'src/prisma/prisma.service';
import { LoginDto, RegisterDto } from './dto';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
    private config: ConfigService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { name, email, password } = registerDto;
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await this.prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    if (user) {
      user.password = '';
      return { user, message: 'User created successfully' };
    }
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const user = await this.prisma.user.findUnique({
      where: {
        email,
      },
    });
    // console.log('user: ', user);

    if (!user) throw new ForbiddenException('Credentials incorrect');

    const pwMatches = await bcrypt.compare(password, user.password);
    // console.log('is password matches ', pwMatches);

    if (!pwMatches) throw new UnauthorizedException('Credentials incorrect');
    const payload = { sub: user.id, email: user.email };
    const secret = this.config.get('JWT_SECRET');
    const token = this.jwt.sign(payload, {
      secret: secret,
      expiresIn: '1h',
    });
    user.password = '';
    return {
      user,
      access_token: token,
      message: 'User logged in successfully!',
    };
  }

  logout() {
    return { message: 'Logged out successfully!' };
  }
}
