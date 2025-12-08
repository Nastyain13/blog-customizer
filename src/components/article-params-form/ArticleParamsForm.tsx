import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { useState, useRef, FormEvent, useEffect, ReactElement } from 'react';
import { Text } from 'src/ui/text';
import styles from './ArticleParamsForm.module.scss';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
	OptionType,
} from 'src/constants/articleProps';
import clsx from 'clsx';

interface ArticleParamsFormProps {
	onApply?: (styles: ArticleStateType) => void;
	currentArticleState?: ArticleStateType;
	showWarnings?: boolean;
}

export const ArticleParamsForm = ({
	onApply,
	currentArticleState: externalArticleState = defaultArticleState,
}: ArticleParamsFormProps): ReactElement => {
	const [isMenuOpen, setMenuOpened] = useState(false);

	const [articleState, setArticleState] =
		useState<ArticleStateType>(externalArticleState);
	const sidebarRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		setArticleState(externalArticleState);
	}, [externalArticleState]);

	useEffect(() => {
		const saved = localStorage.getItem('articleStyles');
		if (saved) {
			try {
				const parsed = JSON.parse(saved);

				if (
					!externalArticleState ||
					JSON.stringify(externalArticleState) ===
						JSON.stringify(defaultArticleState)
				) {
					setArticleState(parsed);
					if (onApply) {
						onApply(parsed);
					}
				}
			} catch (error) {
				console.error('Error parsing saved styles:', error);
			}
		}
	}, []);
	useEffect(() => {
		localStorage.setItem('articleStyles', JSON.stringify(articleState));
	}, [articleState]);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				sidebarRef.current &&
				!sidebarRef.current.contains(event.target as Node) &&
				isMenuOpen
			) {
				setMenuOpened(false);
			}
		};

		const handleEscapeKey = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && isMenuOpen) {
				setMenuOpened(false);
			}
		};

		if (isMenuOpen) {
			document.addEventListener('mousedown', handleClickOutside);
			document.addEventListener('keydown', handleEscapeKey);
		}

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
			document.removeEventListener('keydown', handleEscapeKey);
		};
	}, [isMenuOpen]);

	const handleFontFamilyChange = (selected: OptionType) => {
		const newState = { ...articleState, fontFamilyOption: selected };
		setArticleState(newState);
	};

	const handleFontSizeChange = (selected: OptionType) => {
		const newState = { ...articleState, fontSizeOption: selected };
		setArticleState(newState);
	};

	const handleFontColorChange = (selected: OptionType) => {
		const newState = { ...articleState, fontColor: selected };
		setArticleState(newState);
	};

	const handleBackgroundColorChange = (selected: OptionType) => {
		const newState = { ...articleState, backgroundColor: selected };
		setArticleState(newState);
	};

	const handleContentWidthChange = (selected: OptionType) => {
		const newState = { ...articleState, contentWidth: selected };
		setArticleState(newState);
	};

	const handleReset = () => {
		setArticleState(defaultArticleState);

		if (onApply) {
			onApply(defaultArticleState);
		}

		setMenuOpened(false);
	};

	const handleFormSubmit = (e: FormEvent) => {
		e.preventDefault();

		if (onApply) {
			onApply(articleState);
		}

		setMenuOpened(false);
	};

	return (
		<>
			<ArrowButton
				isOpen={isMenuOpen}
				onClick={() => setMenuOpened(!isMenuOpen)}
			/>
			<aside
				ref={sidebarRef}
				className={clsx(styles.container, {
					[styles.container_open]: isMenuOpen,
				})}>
				<form className={styles.form} onSubmit={handleFormSubmit}>
					<Text as={'h2'} size={31} weight={800} uppercase={true}>
						Задайте параметры
					</Text>

					<fieldset className={styles.fieldSet}>
						<Select
							selected={articleState.fontFamilyOption}
							options={fontFamilyOptions}
							title={'Шрифт'}
							onChange={handleFontFamilyChange}
							onClose={() => {}}
						/>
						<RadioGroup
							name={'fontSize'}
							options={fontSizeOptions}
							selected={articleState.fontSizeOption}
							title={'Размер шрифта'}
							onChange={handleFontSizeChange}
						/>
						<Select
							selected={articleState.fontColor}
							options={fontColors}
							title={'Цвет шрифта'}
							onChange={handleFontColorChange}
							onClose={() => {}}
						/>
					</fieldset>

					<fieldset className={clsx(styles.fieldSet, styles.contentFieldSet)}>
						<Select
							selected={articleState.backgroundColor}
							options={backgroundColors}
							title={'Цвет фона'}
							onChange={handleBackgroundColorChange}
							onClose={() => {}}
						/>
						<Select
							selected={articleState.contentWidth}
							options={contentWidthArr}
							title={'Ширина контента'}
							onChange={handleContentWidthChange}
							onClose={() => {}}
						/>
					</fieldset>

					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='button'
							type='clear'
							onClick={handleReset}
						/>
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
