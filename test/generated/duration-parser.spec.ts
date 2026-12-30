import {
	FailedPredicateException,
	InputMismatchException,
	RecognitionException,
} from 'antlr4';
import { DurationErrorListener } from '$core/duration-error-listener';
import { DurationGrammarUtils } from '$core/duration-grammar-utils';
import { DurationParser } from '$generated/duration-parser';

class ExposedDurationParser extends DurationParser {
	public exposeFailedPredicateException(
		predicate?: string,
		message?: string,
	): FailedPredicateException {
		return this.createFailedPredicateException(predicate, message);
	}
}

const isInputParsable = (input: string): boolean => {
	const errorListener = new DurationErrorListener();
	const parser = DurationGrammarUtils.getParser(input, errorListener);

	parser.parseDuration();

	return errorListener.errors.length === 0;
};

describe('DurationParser', () => {
	describe('#createFailedPredicateException', () => {
		it('should create a failed predicate exception with the supplied details', () => {
			const parser = DurationGrammarUtils.getParser('1w');
			const exposedParser = new ExposedDurationParser(parser.getTokenStream());
			let exception: FailedPredicateException | undefined;

			exposedParser.durationStatement = (): never => {
				exception = exposedParser.exposeFailedPredicateException(
					'valid duration',
					'duration is invalid',
				);
				throw exception;
			};

			const result = exposedParser.durationFactor();

			expect(result.exception).toBeInstanceOf(FailedPredicateException);
			expect(exception?.predicate).toBe('valid duration');
			expect(exception?.message).toContain('duration is invalid');
		});
	});

	describe('#durationExpressionTail', () => {
		it('should retain the injected recovery exception', () => {
			const parser = DurationGrammarUtils.getParser('1w');
			const injectedError = new InputMismatchException(parser);

			parser._errHandler.recoverInline = () => {
				throw injectedError;
			};
			parser._errHandler.reportError = () => {};
			parser._errHandler.recover = () => {};

			expect(parser.durationExpressionTail().exception).toBe(injectedError);
		});
	});

	describe('#durationTermTail', () => {
		it('should retain the injected recovery exception', () => {
			const parser = DurationGrammarUtils.getParser('1w');
			const injectedError = new InputMismatchException(parser);

			parser._errHandler.recoverInline = () => {
				throw injectedError;
			};
			parser._errHandler.reportError = () => {};
			parser._errHandler.recover = () => {};

			expect(parser.durationTermTail().exception).toBe(injectedError);
		});
	});

	describe('#durationFactor', () => {
		it('should retain the injected recovery exception', () => {
			const parser = DurationGrammarUtils.getParser('(');
			const injectedError = new InputMismatchException(parser);

			parser._errHandler.recoverInline = () => {
				throw injectedError;
			};
			parser._errHandler.reportError = () => {};
			parser._errHandler.recover = () => {};

			expect(parser.durationFactor().exception).toBe(injectedError);
		});
	});

	describe('#weeksStatement', () => {
		it('should retain the injected recovery exception', () => {
			const parser = DurationGrammarUtils.getParser('+');
			const injectedError = new InputMismatchException(parser);

			parser._errHandler.recoverInline = () => {
				throw injectedError;
			};
			parser._errHandler.reportError = () => {};
			parser._errHandler.recover = () => {};

			expect(parser.weeksStatement().exception).toBe(injectedError);
		});
	});

	describe('#daysStatement', () => {
		it('should retain the injected recovery exception', () => {
			const parser = DurationGrammarUtils.getParser('+');
			const injectedError = new InputMismatchException(parser);

			parser._errHandler.recoverInline = () => {
				throw injectedError;
			};
			parser._errHandler.reportError = () => {};
			parser._errHandler.recover = () => {};

			expect(parser.daysStatement().exception).toBe(injectedError);
		});
	});

	describe('#hoursStatement', () => {
		it('should retain the injected recovery exception', () => {
			const parser = DurationGrammarUtils.getParser('+');
			const injectedError = new InputMismatchException(parser);

			parser._errHandler.recoverInline = () => {
				throw injectedError;
			};
			parser._errHandler.reportError = () => {};
			parser._errHandler.recover = () => {};

			expect(parser.hoursStatement().exception).toBe(injectedError);
		});
	});

	describe('#minutesStatement', () => {
		it('should retain the injected recovery exception', () => {
			const parser = DurationGrammarUtils.getParser('+');
			const injectedError = new InputMismatchException(parser);

			parser._errHandler.recoverInline = () => {
				throw injectedError;
			};
			parser._errHandler.reportError = () => {};
			parser._errHandler.recover = () => {};

			expect(parser.minutesStatement().exception).toBe(injectedError);
		});
	});

	describe('#secondsStatement', () => {
		it('should retain the injected recovery exception', () => {
			const parser = DurationGrammarUtils.getParser('+');
			const injectedError = new InputMismatchException(parser);

			parser._errHandler.recoverInline = () => {
				throw injectedError;
			};
			parser._errHandler.reportError = () => {};
			parser._errHandler.recover = () => {};

			expect(parser.secondsStatement().exception).toBe(injectedError);
		});
	});

	describe('#millisecondsStatement', () => {
		it('should retain the injected recovery exception', () => {
			const parser = DurationGrammarUtils.getParser('+');
			const injectedError = new InputMismatchException(parser);

			parser._errHandler.recoverInline = () => {
				throw injectedError;
			};
			parser._errHandler.reportError = () => {};
			parser._errHandler.recover = () => {};

			expect(parser.millisecondsStatement().exception).toBe(injectedError);
		});
	});

	describe('#valueStatement', () => {
		it('should retain the injected recovery exception', () => {
			const parser = DurationGrammarUtils.getParser('+');
			const injectedError = new InputMismatchException(parser);

			parser._errHandler.recoverInline = () => {
				throw injectedError;
			};
			parser._errHandler.reportError = () => {};
			parser._errHandler.recover = () => {};

			expect(parser.valueStatement().exception).toBe(injectedError);
		});
	});

	describe('#durationExpression', () => {
		it('should record and recover from a nested recognition exception', () => {
			const parser = DurationGrammarUtils.getParser('1w');
			const error = new InputMismatchException(parser);

			parser._errHandler.reportError = () => {};
			parser._errHandler.recover = () => {};
			parser.durationTerm = (): never => {
				throw error;
			};

			expect(parser.durationExpression().exception).toBe(error);
		});

		it('should rethrow an unexpected child error', () => {
			const parser = DurationGrammarUtils.getParser('1w');
			const error = new Error('child failure');

			parser.durationTerm = (): never => {
				throw error;
			};

			let caught: unknown;
			try {
				parser.durationExpression();
			} catch (caughtError) {
				caught = caughtError;
			}

			expect(caught).toBe(error);
		});
	});

	describe('#durationTerm', () => {
		it('should record and recover from a nested recognition exception', () => {
			const parser = DurationGrammarUtils.getParser('1w');
			const error = new InputMismatchException(parser);

			parser._errHandler.reportError = () => {};
			parser._errHandler.recover = () => {};
			parser.durationFactor = (): never => {
				throw error;
			};

			expect(parser.durationTerm().exception).toBe(error);
		});

		it('should rethrow an unexpected child error', () => {
			const parser = DurationGrammarUtils.getParser('1w');
			const error = new Error('child failure');

			parser.durationFactor = (): never => {
				throw error;
			};

			let caught: unknown;
			try {
				parser.durationTerm();
			} catch (caughtError) {
				caught = caughtError;
			}

			expect(caught).toBe(error);
		});
	});

	describe('#parseDuration', () => {
		it('should rethrow an unexpected duration statement error', () => {
			const parser = DurationGrammarUtils.getParser('1w');
			const error = new Error('duration statement failure');

			parser.durationStatement = (): never => {
				throw error;
			};

			let caught: unknown;
			try {
				parser.parseDuration();
			} catch (caughtError) {
				caught = caughtError;
			}

			expect(caught).toBe(error);
		});
	});

	describe('#durationExpressionTail', () => {
		it('should rethrow an unexpected duration term error', () => {
			const parser = DurationGrammarUtils.getParser('+2d');
			const error = new Error('duration term failure');

			parser.durationTerm = (): never => {
				throw error;
			};

			let caught: unknown;
			try {
				parser.durationExpressionTail();
			} catch (caughtError) {
				caught = caughtError;
			}

			expect(caught).toBe(error);
		});
	});

	describe('#durationTermTail', () => {
		it('should rethrow an unexpected value statement error', () => {
			const parser = DurationGrammarUtils.getParser('*2');
			const error = new Error('value statement failure');

			parser.valueStatement = (): never => {
				throw error;
			};

			let caught: unknown;
			try {
				parser.durationTermTail();
			} catch (caughtError) {
				caught = caughtError;
			}

			expect(caught).toBe(error);
		});
	});

	describe('#durationFactor', () => {
		it('should rethrow an unexpected duration statement error', () => {
			const parser = DurationGrammarUtils.getParser('1w');
			const error = new Error('duration statement failure');

			parser.durationStatement = (): never => {
				throw error;
			};

			let caught: unknown;
			try {
				parser.durationFactor();
			} catch (caughtError) {
				caught = caughtError;
			}

			expect(caught).toBe(error);
		});
	});

	describe('#durationStatement', () => {
		it('should rethrow an unexpected weeks statement error', () => {
			const parser = DurationGrammarUtils.getParser('1w');
			const error = new Error('weeks statement failure');

			parser.weeksStatement = (): never => {
				throw error;
			};

			let caught: unknown;
			try {
				parser.durationStatement();
			} catch (caughtError) {
				caught = caughtError;
			}

			expect(caught).toBe(error);
		});
	});

	describe('#weeksStatement', () => {
		it('should rethrow an unexpected token match error', () => {
			const parser = DurationGrammarUtils.getParser('1w');
			const error = new Error('token match failure');

			parser.match = (): never => {
				throw error;
			};

			let caught: unknown;
			try {
				parser.weeksStatement();
			} catch (caughtError) {
				caught = caughtError;
			}

			expect(caught).toBe(error);
		});
	});

	describe('#daysStatement', () => {
		it('should rethrow an unexpected token match error', () => {
			const parser = DurationGrammarUtils.getParser('1d');
			const error = new Error('token match failure');

			parser.match = (): never => {
				throw error;
			};

			let caught: unknown;
			try {
				parser.daysStatement();
			} catch (caughtError) {
				caught = caughtError;
			}

			expect(caught).toBe(error);
		});
	});

	describe('#hoursStatement', () => {
		it('should rethrow an unexpected token match error', () => {
			const parser = DurationGrammarUtils.getParser('1h');
			const error = new Error('token match failure');

			parser.match = (): never => {
				throw error;
			};

			let caught: unknown;
			try {
				parser.hoursStatement();
			} catch (caughtError) {
				caught = caughtError;
			}

			expect(caught).toBe(error);
		});
	});

	describe('#minutesStatement', () => {
		it('should rethrow an unexpected token match error', () => {
			const parser = DurationGrammarUtils.getParser('1m');
			const error = new Error('token match failure');

			parser.match = (): never => {
				throw error;
			};

			let caught: unknown;
			try {
				parser.minutesStatement();
			} catch (caughtError) {
				caught = caughtError;
			}

			expect(caught).toBe(error);
		});
	});

	describe('#secondsStatement', () => {
		it('should rethrow an unexpected token match error', () => {
			const parser = DurationGrammarUtils.getParser('1s');
			const error = new Error('token match failure');

			parser.match = (): never => {
				throw error;
			};

			let caught: unknown;
			try {
				parser.secondsStatement();
			} catch (caughtError) {
				caught = caughtError;
			}

			expect(caught).toBe(error);
		});
	});

	describe('#millisecondsStatement', () => {
		it('should rethrow an unexpected token match error', () => {
			const parser = DurationGrammarUtils.getParser('1ms');
			const error = new Error('token match failure');

			parser.match = (): never => {
				throw error;
			};

			let caught: unknown;
			try {
				parser.millisecondsStatement();
			} catch (caughtError) {
				caught = caughtError;
			}

			expect(caught).toBe(error);
		});
	});

	describe('#valueStatement', () => {
		it('should rethrow an unexpected token match error', () => {
			const parser = DurationGrammarUtils.getParser('1');
			const error = new Error('token match failure');

			parser.match = (): never => {
				throw error;
			};

			let caught: unknown;
			try {
				parser.valueStatement();
			} catch (caughtError) {
				caught = caughtError;
			}

			expect(caught).toBe(error);
		});
	});

	describe('#parseDuration', () => {
		const validExamples = [
			'1w2d3h4m5s6ms',
			'(1w2d*1)+3h4m5s6ms',
			'1w+(2d3h/3)-4m5s6ms',
			'1.5w',
			'1w*2',
			'(1w*2)-3h',
			'1w+2d',
			'(1w+2d)-3h',
			'1w-2d',
			'(1w-2d)+3h',
			'1w+2d*3',
			'1w-2d/3',
			'123ms',
			'1d 1h 1m 1s 1ms',
			'0w',
			'2.5d',
			'3h',
			'4m',
			'5s',
			'6ms',
			'1w + 2d - 3h + 4m',
			'((1w + 2d) * 3) / 2',
			'1w\n+\t2d',
		];

		validExamples.forEach((input) => {
			it(`should parse input "${input}" without any problems`, () => {
				expect(isInputParsable(input)).toBeTruthy();
			});
		});

		const invalidExamples = [
			'2d1w3h4m5s6ms',
			'(2d1w*1)+3h5s4m6ms',
			'1.5F',
			'1w+d',
			'(w+2d)-3h',
			'(1w-2d)+h',
			'1w+2d* ',
			'1w-2d/ ',
			'12  3',
			'1d 1m 1s 1ms 1h',
			'1 1d 1h 1m 1s',
			'(1w+2d',
			'1w+2d)',
			'*1w',
			'1w*2d',
			'1w/2d',
			'1w*',
		];

		invalidExamples.forEach((input) => {
			it(`should return error on "${input}"`, () => {
				expect(isInputParsable(input)).toBeFalsy();
			});
		});
	});

	describe('#vocabulary', () => {
		it('should return proper vocabulary', () => {
			const parser = DurationGrammarUtils.getParser('');

			expect(parser.getLiteralNames()).toEqual(DurationParser.literalNames);
		});
	});

	describe('#grammarFileName', () => {
		it('should return proper filename', () => {
			const parser = DurationGrammarUtils.getParser('');

			expect(parser.grammarFileName).toBe('Duration.g4');
		});
	});

	describe('#ruleNames', () => {
		it('should return proper rule names', () => {
			const parser = DurationGrammarUtils.getParser('');

			expect(parser.ruleNames).toEqual(DurationParser.ruleNames);
		});
	});

	describe('#serializedATN', () => {
		it('should return proper atn', () => {
			const parser = DurationGrammarUtils.getParser('');

			expect(parser.serializedATN).toEqual(DurationParser._serializedATN);
		});
	});
});
