import { Button, Card, InputNumber, message, Typography } from 'antd';
import React, { useEffect, useState } from 'react';

const { Title, Text } = Typography;

const GuessNumber: React.FC = () => {
  const [target, setTarget] = useState<number>(0);
  const [guess, setGuess] = useState<number | null>(null);
  const [attempts, setAttempts] = useState<number>(10);
  const [result, setResult] = useState<string>('');
  const [gameOver, setGameOver] = useState<boolean>(false);

  useEffect(() => {
    // Sinh số ngẫu nhiên khi bắt đầu chơi
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    setTarget(randomNumber);
  }, []);

  const handleGuess = () => {
    if (guess === null) {
      message.warning('Vui lòng nhập số!');
      return;
    }

    if (guess === target) {
      setResult('🎉 Chúc mừng! Bạn đã đoán đúng!');
      setGameOver(true);
      return;
    }

    const remaining = attempts - 1;
    setAttempts(remaining);

    if (guess < target) {
      setResult('⬇️ Bạn đoán quá thấp!');
    } else {
      setResult('⬆️ Bạn đoán quá cao!');
    }

    if (remaining === 0) {
      setResult(` Bạn đã hết lượt. Số đúng là ${target}.`);
      setGameOver(true);
    }
  };

  const handleReset = () => {
    setTarget(Math.floor(Math.random() * 100) + 1);
    setAttempts(10);
    setGuess(null);
    setResult('');
    setGameOver(false);
  };

  return (
    <Card style={{ maxWidth: 400, margin: 'auto' }}>
      <Title level={3}> Game đoán số</Title>

      <Text>Bạn có {attempts} lượt đoán</Text>

      <div style={{ margin: '16px 0' }}>
        <InputNumber
          min={1}
          max={100}
          value={guess}
          onChange={setGuess}
          disabled={gameOver}
          style={{ width: '100%' }}
          placeholder="Nhập số từ 1 đến 100"
        />
      </div>

      <Button
        type="primary"
        onClick={handleGuess}
        disabled={gameOver}
        block
      >
        Đoán
      </Button>

      {result && (
        <div style={{ marginTop: 16 }}>
          <Text strong>{result}</Text>
        </div>
      )}

      {gameOver && (
        <Button style={{ marginTop: 16 }} onClick={handleReset} block>
          Chơi lại
        </Button>
      )}
    </Card>
  );
};

export default GuessNumber;
