import { DurationErrorListener } from '$core/duration-error-listener';
import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { DurationLexer } from '$generated/duration-lexer';

describe('DurationLexer', () => {
	describe('#nextToken', () => {
		it('should tokenize valid duration expressions', () => {
			const lexer = DurationGrammarUtils.getLexer('1w + 2d - 3h * 4m / 5s + 6ms');
			const actualTokens = [];
			let token = lexer.nextToken();

			while (token.type !== DurationLexer.EOF) {
				actualTokens.push({ type: token.type, text: token.text });
				token = lexer.nextToken();
			}

			expect(actualTokens).toEqual([
				{ type: DurationLexer.NUMBER, text: '1' },
				{ type: DurationLexer.WEEK, text: 'w' },
				{ type: DurationLexer.ADD, text: '+' },
				{ type: DurationLexer.NUMBER, text: '2' },
				{ type: DurationLexer.DAY, text: 'd' },
				{ type: DurationLexer.SUB, text: '-' },
				{ type: DurationLexer.NUMBER, text: '3' },
				{ type: DurationLexer.HOUR, text: 'h' },
				{ type: DurationLexer.MUL, text: '*' },
				{ type: DurationLexer.NUMBER, text: '4' },
				{ type: DurationLexer.MINUTE, text: 'm' },
				{ type: DurationLexer.DIV, text: '/' },
				{ type: DurationLexer.NUMBER, text: '5' },
				{ type: DurationLexer.SECOND, text: 's' },
				{ type: DurationLexer.ADD, text: '+' },
				{ type: DurationLexer.NUMBER, text: '6' },
				{ type: DurationLexer.MILLISECONDS, text: 'ms' },
			]);

			expect(token.type).toBe(DurationLexer.EOF);
			expect(token.text).toBe('<EOF>');
		});

		it('should report invalid input through the supplied error listener', () => {
			const errorListener = new DurationErrorListener();
			const lexer = DurationGrammarUtils.getLexer('invalid input', errorListener);

			lexer.removeErrorListeners();
			lexer.addErrorListener(errorListener);

			while (lexer.nextToken().type !== DurationLexer.EOF) {
				continue;
			}

			expect(errorListener.errors.length).toBeGreaterThan(0);
			expect(errorListener.errors[0]?.message).toContain('token recognition error');
		});
	});

	describe('#metadata', () => {
		it('should expose generated lexer metadata', () => {
			const lexer = DurationGrammarUtils.getLexer('');

			expect(lexer.grammarFileName).toBe('Duration.g4');
			expect(lexer.literalNames).toEqual(DurationLexer.literalNames);
			expect(lexer.symbolicNames).toEqual(DurationLexer.symbolicNames);
			expect(lexer.ruleNames).toEqual(DurationLexer.ruleNames);
			expect(lexer.serializedATN).toEqual(DurationLexer._serializedATN);
			expect(lexer.channelNames).toEqual(DurationLexer.channelNames);
			expect(lexer.modeNames).toEqual(DurationLexer.modeNames);
		});
	});
});
